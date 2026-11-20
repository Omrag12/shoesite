import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      unique: true,
      required: true,
    },

    // Logged-in user reference
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Snapshot of user details at time of order
    user: {
      firstName: { type: String, required: true },
      lastName: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },

      // ✅ FIX: accept plain string address
      address: {
        type: String,
        required: true,
      },
    },

    cart: [
      {
        // ✅ FIX: allow product reference but not required
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
        },

        // snapshot data (important if product later changes/deletes)
        name: { type: String, required: true },
        price: { type: Number, required: true },
        qty: { type: Number, required: true },
        image: String,
      },
    ],

    total: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "packed", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    shipping: {
      courierId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Courier",
      },
      courierName: String,
      trackingNumber: String,
      expectedDelivery: Date,
      shippingDate: {
        type: Date,
        default: Date.now,
      },

    },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
