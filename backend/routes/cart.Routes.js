import express from "express";
import Cart from "../models/Cart.js";
import {getCartItems} from "../controller/cart.controller.js";

const router = express.Router();

router.get("/:userId", getCartItems)


export default router;
