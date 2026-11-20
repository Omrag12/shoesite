import express from "express";

import {
getAllTransactions,
getTransactionById,
createTransaction,
updateTransactionStatus
} from"../controller/transaction.controller.js";
import { protect } from "../middleware/Auth.js";
import { adminOnly } from "../middleware/admin.js";

const router = express.Router();

// ✅ ADMIN: Get all transactions
router.get("/", protect, adminOnly, getAllTransactions);

// ✅ ADMIN: Get transaction by ID
router.get("/:id", protect, adminOnly, getTransactionById);

// ✅ ADMIN: Create transaction (optional)
router.post("/", protect, adminOnly, createTransaction);

// ✅ ADMIN: Update transaction status
router.put("/:id/status", protect, adminOnly, updateTransactionStatus);

export default router;
