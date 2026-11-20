import express from "express";
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controller/adminUser.controller.js";
import { protect } from "../middleware/Auth.js";
import { adminOnly } from "../middleware/admin.js";

const router = express.Router();

// 🔐 Protect all admin routes
router.use(protect);
router.use(adminOnly);

// 👤 Users CRUD
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
