import Order from "../models/Order.js";
import Transaction from "../models/Transaction.js";
import Courier from "../models/Courier.js";
import Notification from "../models/Notification.js";
import transporter from "../config/mailConfig.js";


const sendStatusEmail = async (order, status) => {
  const mailOptions = {
    from: process.env.MAIL_USER,
    to: order.user.email,
    subject: `Order Update: ${order.status}`,
    html: `
      <div style="font-family: sans-serif; line-height: 1.5;">
        <h2>Hello ${order.user.firstName},</h2>
        <p>The status of your order <strong>${order.orderId}</strong> has been updated to: 
           <span style="color: #2563eb; font-weight: bold; text-transform: uppercase;">${status}</span>.
        </p>
        ${status === 'shipped' ? `<p>Your tracking number is: <b>${order.shipping.trackingNumber}</b> via ${order.shipping.courierName}</p>` : ''}
        <p>Log in to your dashboard to see more details.</p>
        <hr />
        <p style="font-size: 12px; color: #666;">Thank you for shopping with us!</p>
      </div>`
  };

  return transporter.sendMail(mailOptions).catch(err => console.error("Mail Error:", err));
};

/* ================= CREATE ORDER ================= */

export const createOrder = async (req, res) => {
  try {
    const { user, cart, total } = req.body;

    if (!user || !cart || !total) {
      return res.status(400).json({ message: "Missing required order details" });
    }

    /* Generate Order ID */
    const year = new Date().getFullYear();
    const lastOrder = await Order.findOne({
      orderId: new RegExp(`^ORD${year}`)
    }).sort({ createdAt: -1 });

    let nextNumber = 1;
    if (lastOrder?.orderId) {
      const lastNumber = parseInt(lastOrder.orderId.replace(`ORD${year}`, ""));
      nextNumber = isNaN(lastNumber) ? 1 : lastNumber + 1;
    }

    const orderId = `ORD${year}${String(nextNumber).padStart(4, "0")}`;

    /* Create Order */
    const newOrder = await Order.create({
      orderId,
      user,
      userId: req.user.id,
      cart,
      total,
      status: "pending",
    });

    await Notification.create({
      userId: req.user.id,
      title: "Order Placed",
      message: `Your order ${newOrder.orderId} has been placed successfully.`,
      link: `/orders/${newOrder.orderId}`,
    });

    /* ✅ CREATE TRANSACTION */
    await Transaction.create({
      orderId: newOrder.orderId,
      customer: `${user.firstName} ${user.lastName}`,
      email: user.email,
      totalAmount: total,
      dueDate: new Date(),
      status: "Pending",
    });

    // Send email in the background (don't await if you want speed, 
    // but use the correct variables: newOrder and "pending")
    sendStatusEmail(newOrder, "pending");

    /* ✅ ALWAYS RETURN when sending a response to stop execution */
    return res.status(201).json({
      message: "Order placed successfully",
      orderId: newOrder.orderId,
      order: newOrder,
    });

  } catch (error) {
    console.error("Order Error:", error);

    // Check if response was already sent to avoid ERR_HTTP_HEADERS_SENT
    if (!res.headersSent) {
      return res.status(500).json({ message: "Server error during order creation" });
    }
  }
};


/* ================= GET ORDER ================= */
export const getOrderByID = async (req, res) => {
  try {
    const { id } = req.params;

    const order = id.match(/^[0-9a-fA-F]{24}$/)
      ? await Order.findById(id)
      : await Order.findOne({ orderId: id });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    const isAdmin = req.user.role === "admin";
    const isOwner = order.userId.toString() === req.user.id;

    if (!isAdmin && !isOwner) {
      return res.status(403).json({ message: "Unauthorized access" });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Server error fetching order" });
  }
};

/* ================= MY ORDERS ================= */
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch {
    res.status(500).json({ message: "Server error fetching orders" });
  }
};

/* ================= ADMIN ORDERS ================= */
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

/* ================= UPDATE ORDER STATUS ================= */
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["pending", "packed", "shipped", "delivered", "cancelled"];

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    // 1. Update the Order
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) return res.status(404).json({ message: "Order not found" });

    // 2. Sync Transaction Status
    const statusMap = {
      pending: "Pending",
      packed: "Completed",
      shipped: "Completed",
      delivered: "Completed",
      cancelled: "Failed",
    };

    await Notification.create({
      userId: ADMIN_USER_ID,
      title: "New Order Received",
      message: `Order ${order.orderId} placed by ${order.user.firstName}`,
      link: `/admin/orders/${order._id}`,
    });

    await Transaction.findOneAndUpdate(
      { orderId: order.orderId },
      { status: statusMap[status] }
    );
    sendStatusEmail(order, status);
    res.json({ message: "Status updated and email sent", order });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update status" });
  }
};

// order.controller.js
export const getEcommerceStats = async (req, res) => {
  try {
    // --- 1. Get total counts (Current Period) ---
    const totalOrders = await Order.countDocuments();
    const totalCustomers = await Order.distinct("userId").then(users => users.length);

    // --- 2. Calculate Growth for Customers (Example) ---
    // Define current and previous periods
    const now = new Date();
    const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const previousMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const previousMonthEnd = currentMonthStart;

    // Get customers from previous month
    const previousCustomers = await Order.distinct("userId", {
      createdAt: { $gte: previousMonthStart, $lt: previousMonthEnd }
    }).then(users => users.length);

    // Calculate percentage change for customers
    let customerPercentage = 0;
    let isCustomerUp = true;
    if (previousCustomers > 0) {
      const difference = totalCustomers - previousCustomers;
      // Calculate the actual percentage change
      customerPercentage = (difference / previousCustomers) * 100;
      isCustomerUp = difference >= 0;
    } else if (totalCustomers > 0) {
        // Handle case where previous month had zero customers (infinite growth from 0)
        customerPercentage = 100;
        isCustomerUp = true;
    }
    // Format the percentage to two decimal places
    const formattedCustomerPercentage = customerPercentage.toFixed(2) + "%";


    // --- 3. Return the dynamic results ---
    res.json([
      {
        type: "customers",
        title: "Customers",
        value: totalCustomers.toLocaleString(),
        percentage: formattedCustomerPercentage, // Now dynamic
        isUp: isCustomerUp,
      },
      {
        type: "orders",
        title: "Orders",
        value: totalOrders.toLocaleString(),
        percentage: "9.05%", // Still needs the order history logic added
        isUp: false,
      }
    ]);
  } catch (error) {
    console.error("Error fetching stats:", error);
    res.status(500).json({ message: "Error fetching stats" });
  }
};

// order.controller.js

export const getMonthlyTargetStats = async (req, res) => {
  try {
    const now = new Date();
    const startOfToday = new Date(now.setHours(0, 0, 0, 0));
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

    // 1. Get Today's Revenue
    const todayData = await Order.aggregate([
      { $match: { createdAt: { $gte: startOfToday }, status: { $ne: "cancelled" } } },
      { $group: { _id: null, total: { $sum: "$total" } } }
    ]);

    // 2. Get This Month's Revenue
    const thisMonthData = await Order.aggregate([
      { $match: { createdAt: { $gte: startOfMonth }, status: { $ne: "cancelled" } } },
      { $group: { _id: null, total: { $sum: "$total" } } }
    ]);

    // 3. Get Last Month's Revenue (for growth calc)
    const lastMonthData = await Order.aggregate([
      { $match: { createdAt: { $gte: startOfLastMonth, $lte: endOfLastMonth }, status: { $ne: "cancelled" } } },
      { $group: { _id: null, total: { $sum: "$total" } } }
    ]);

    const target = 20000; // Static target or fetch from a 'Settings' model
    const revenue = thisMonthData[0]?.total || 0;
    const today = todayData[0]?.total || 0;
    const lastMonthTotal = lastMonthData[0]?.total || 0;

    // Calculations
    const progress = parseFloat(((revenue / target) * 100).toFixed(2));
    const growth = lastMonthTotal > 0 
      ? (((revenue - lastMonthTotal) / lastMonthTotal) * 100).toFixed(1) 
      : 100;

    res.json({
      target,
      revenue,
      today,
      progress: progress > 100 ? 100 : progress, // Cap chart at 100%
      growth: parseFloat(growth),
    });
  } catch (error) {
    res.status(500).json({ message: "Error calculating target stats" });
  }
};

export const shipOrder = async (req, res) => {
  try {
    const { courierId, trackingNumber, expectedDelivery } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    // Fetch courier name automatically
    const courier = await Courier.findById(courierId);
    if (!courier) return res.status(404).json({ message: "Courier not found" });

    order.shipping = {
      courierId,
      courierName: courier.companyName, // ✅ ensures courierName is always set
      trackingNumber,
      expectedDelivery,
    };

    order.status = "shipped";
    await order.save();

    res.json({ message: "Order shipped successfully", order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Shipping failed" });
  }
};

// order.controller.js

export const getMonthlySalesData = async (req, res) => {
  try {
    const year = new Date().getFullYear();
    
    const sales = await Order.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(`${year}-01-01`),
            $lte: new Date(`${year}-12-31`),
          },
          status: { $ne: "cancelled" }, // Don't count cancelled orders
        },
      },
      {
        $group: {
          _id: { $month: "$createdAt" },
          totalSales: { $sum: "$total" },
        },
      },
      { $sort: { "_id": 1 } },
    ]);

    // Create a 12-month array filled with 0s
    const monthlyData = Array(12).fill(0);
    
    // Map DB results into the correct month index
    sales.forEach((item) => {
      monthlyData[item._id - 1] = item.totalSales;
    });

    res.status(200).json(monthlyData);
  } catch (error) {
    console.error("Monthly Sales Error:", error);
    res.status(500).json({ message: "Error fetching monthly sales" });
  }
};
