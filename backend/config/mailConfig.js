import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail', // or use a professional service like SendGrid
  auth: {
    user: process.env.MAIL_USER, // Your email address from .env
    pass: process.env.MAIL_PASS, // Your app password from .env
  },
});

export default transporter;