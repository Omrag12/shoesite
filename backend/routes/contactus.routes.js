import express from "express";
import { contactus } from "../controller/contactus.controller.js";

const router = express.Router();

router.post("/", contactus);

export default router;
