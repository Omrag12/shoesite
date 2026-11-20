import mongoose from "mongoose";

import Courier from "../models/Courier.js";
import Order from "../models/Order.js";

// GET all couriers
export const getAllCouriers = async (req, res) => {
  try {
    const couriers = await Courier.find();
    res.status(200).json(couriers);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch couriers",
      error: error.message,
    });
  }
};

// CREATE new courier
export const createCourier = async (req, res) => {
  try {
    console.log("Request body:", req.body); // 👈 ADD THIS

    const courier = new Courier(req.body);
    await courier.save();

    res.status(201).json(courier);
  } catch (error) {
    console.error("Courier create error:", error); // 👈 ADD THIS

    res.status(500).json({
      message: "Failed to create courier",
      error: error.message,
    });
  }
};

export const deleteCourier = async (req, res) => {
  try {
    const deletedCourier = await Courier.findByIdAndDelete(req.params.id);

    if (!deletedCourier) {
      return res.status(404).json({ message: "Courier not found" });
    }

    res.status(200).json({ message: "Courier deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCourierOrders = async (req, res) => {
  try {
    const { id } = req.params;

    // Find orders for this courier
    const orders = await Order.find({
      "shipping.courierId": new mongoose.Types.ObjectId(id),
    })
      .populate("userId", "firstName lastName") // populate user details
      .populate("shipping.courierId", "companyName") // populate current courier name
      .sort({ createdAt: -1 });

    // Map orders to include dynamic courier name
    const result = orders.map(order => ({
      ...order.toObject(),
      shipping: {
        ...order.shipping,
        courierName: order.shipping.courierId?.companyName || order.shipping.courierName
      }
    }));

    res.status(200).json(result);
  } catch (error) {
    console.error("Courier Orders Error:", error);
    res.status(500).json({
      message: "Failed to fetch courier orders",
      error: error.message,
    });
  }
};
