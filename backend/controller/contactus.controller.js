import express from "express";
import Contact from "../models/Contactus.js";
import transporter from "../config/mailConfig.js";

const router = express.Router();


export const contactus = async (req, res) => {
  try {
    const { fullName, email, message } = req.body;

    if (!fullName || !email || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const newMessage = new Contact({ fullName, email, message });
    await newMessage.save();
    console.log(newMessage) 
    res.status(201).json({ success: true, message: "Message saved successfully!" });
  } catch (error) {
    console.error("Contact Error:", error);
    res.status(500).json({ message: "Server error, please try again later." });
  }
};

export default router;