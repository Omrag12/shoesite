
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import Productroutes from "./routes/Product.routes.js";
import cartRoutes from "./routes/cart.Routes.js";
import OrderRoutes from "./routes/order.routes.js";
import userRoutes from "./routes/userAuth.routes.js";
import ContactRoutes from "./routes/contactus.routes.js";
import adminUserRoutes from "./routes/adminUser.routes.js";
import transactionRoutes from "./routes/transaction.routes.js";
import courierRoutes from "./routes/courier.routes.js";
import notificationRoutes from "./routes/notification.routes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Authentication and wishlist
app.use("/auth", userRoutes);

// Products
app.use("/product", Productroutes);

// Cart and orders
app.use("/api/cart", cartRoutes);
app.use("/api/orders", OrderRoutes);

// Other routes
app.use("/api/contact", ContactRoutes);
app.use("/api/admin/users", adminUserRoutes);
app.use("/api/admin/transactions", transactionRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/couriers", courierRoutes);

// Home
app.get("/", (req, res) => {
  res.send("Shoes site backend running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log("Authentication routes registered at /auth");
});
