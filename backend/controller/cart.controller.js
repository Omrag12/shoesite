import Cart from "../models/Cart.js";

export const getCartItems = async (req, res) => {
  try {
    const userId = String(req.params.userId); 

    const cart = await Cart.findOne({ userId });

    res.status(200).json({
      items: cart ? cart.items : []
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


