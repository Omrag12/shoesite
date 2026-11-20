import express from "express";
import { getMyNotifications, markAsRead } from"../controller/notification.controller.js";
import { protect } from "../middleware/Auth.js";

const router = express.Router();

router.get("/", protect, getMyNotifications);
router.patch("/:id/read", protect, markAsRead);

export default router;