import express from "express";
import { login,register,getWishlist, toggleWishlist,getMe,updateMe  } from "../controller/user.controller.js";
import { protect } from "../middleware/Auth.js";

const router = express.Router();

router.post("/login", login);
router.post("/register", register);

router.get("/wishlist", protect, getWishlist);
router.post("/wishlist/toggle", protect, toggleWishlist);

router.get("/me", protect, getMe);
router.put("/me", protect, updateMe);
export default router;
