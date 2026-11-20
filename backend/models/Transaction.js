import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    customer: { type: String, required: true },
    email: { type: String, required: true },

    // ✅ FIXED TYPES
    totalAmount: { type: Number, required: true },
    dueDate: { type: Date, required: true },

    status: {
      type: String,
      enum: ["Completed", "Pending", "Failed"],
      default: "Pending",
    },
  },
  { timestamps: true }
);


const Transaction = mongoose.model("Transaction", transactionSchema);
export default Transaction;
