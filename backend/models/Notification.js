import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true
},
    title: String,
    message: String,
    type: {
      type: String,
      enum: ["order", "status", "shipping", "system"],
      default: "system",
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    link: String, // redirect link
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);