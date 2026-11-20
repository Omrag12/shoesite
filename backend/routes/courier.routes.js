import express from "express";
import {
  getAllCouriers,
  createCourier,
  deleteCourier,
  getCourierOrders,
} from "../controller/courier.controller.js";

const router = express.Router();

// BASE: /api/couriers
router.get("/", getAllCouriers);
router.post("/", createCourier);
router.delete("/:id", deleteCourier);
router.get("/:id/orders", getCourierOrders);
// 👈 ADD THIS ROUTE

export default router;
