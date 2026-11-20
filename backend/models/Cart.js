import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  userId: String,
  items: [   // 👈 CHANGE products → items
    {
      productId: String,
      name: String,
      price: Number,
      qty: Number,
      image: String,
    },
  ],
});


export default mongoose.model("Cart", cartSchema);
