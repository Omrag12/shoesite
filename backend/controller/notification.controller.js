import mongoose from "mongoose";
import Notification from "../models/Notification.js";

export const getMyNotifications = async (req, res) => {
  try {
    const filter =
      req.user.role === "admin"
        ? {} // admin sees all
        : { userId: req.user.id };

    const notifications = await Notification.find(filter)
      .sort({ createdAt: -1 });

    res.json(notifications);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch notifications" });
  }
};

export const markAsRead = async (req, res) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, {
      isRead: true,
    });

    res.json({ message: "Marked as read" });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Failed to update notification" });
  }
};