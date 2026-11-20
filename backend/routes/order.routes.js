import express from "express";


import { protect } from "../middleware/Auth.js";
import { adminOnly } from "../middleware/admin.js";
import {
  createOrder,
  getOrderByID,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  getEcommerceStats,
  shipOrder,
 getMonthlyTargetStats,
 getMonthlySalesData
} from "../controller/order.controller.js";

const router = express.Router();

// USER
// USER
router.post("/create", protect, createOrder);
router.get("/myorders", protect, getMyOrders);
router.get("/:id", protect, getOrderByID);

// ADMIN
router.get("/admin/all", protect, adminOnly, getAllOrders);
router.get("/admin/:id", protect, adminOnly, getOrderByID);
router.put("/admin/:id/status", protect, adminOnly, updateOrderStatus);
router.get("/admin/stats/metrics", protect, adminOnly, getEcommerceStats);
router.get("/admin/stats/metrics", protect, adminOnly,getMonthlyTargetStats );
router.put("/admin/:id/ship",protect,adminOnly,shipOrder);
// routes/order.routes.js
router.get("/stats/monthly-target", protect, adminOnly, getMonthlyTargetStats);
router.get("/orders/monthly-sales", protect, adminOnly, getMonthlySalesData);


export default router;

