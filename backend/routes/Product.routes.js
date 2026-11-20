import express from "express";
import {
  product,
  getProductById,
  SearchProduct,
  getProductByCategory,
  addProduct,
  updateProduct,
  deleteProduct

} from "../controller/product.controller.js";

const router = express.Router();

router.get("/", product);
router.get("/search", SearchProduct);              // ✅ search BEFORE :id
router.get("/getProductByCategory/:category", getProductByCategory);
router.get("/:id", getProductById); 

router.post("/admin/", addProduct);
router.put("/admin/:id", updateProduct);
router.delete("/admin/:id", deleteProduct);

export default router;
