// models/Courier.js
import mongoose from "mongoose";

const courierSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  email: { type: String },
  pickupAddress: { type: String },
  pincode: { type: String },
  dailyVolume: { type: String },
});


const Courier = mongoose.model("Courier", courierSchema);
export default Courier;
