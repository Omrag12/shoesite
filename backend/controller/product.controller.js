 import express from "express";
const router = express.Router(); 
import Product from "../models/Product.js";

 export const product= async (req, res) => {
   try {
     const products = await Product.find();
     res.status(200).json(products);
   } catch (error) {
     res.status(500).json({ message: error.message });
   }
 };

export const SearchProduct = async (req, res) => {
  try {
    const q = req.query.q?.trim();

    if (!q) {
      return res.json([]);
    }

    const products = await Product.find({
      category: { $exists: true },   // ✅ exclude users & garbage docs
      $or: [
        { name: { $regex: q, $options: "i" } },
        { brand: { $regex: q, $options: "i" } }
      ]
    });

    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Search failed" });
  }
};


 export const getProductById=async (req, res) => {
 try {
  
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
  };

  // Controller for Kids, Men, and Women
export const getProductByCategory = async (req, res) => {
  try {
    // Get category from the URL (e.g., 'women' from /getProductByCategory/women)
    const { category } = req.params;

    // Filter in MongoDB (using case-insensitive regex for safety)
    const products = await Product.find({ 
      category: { $regex: new RegExp(`^${category}$`, 'i') } 
    });

    if (products.length === 0) {
      return res.status(404).json({ message: "No products found in this category" });
    }

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const addProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // ✅ Accept images from frontend
    if (req.body.images) {
      product.images = req.body.images;
    }

    if (req.body.image) {
      product.image = req.body.image; // main image
    }

    product.name = req.body.name;
    product.brand = req.body.brand;
    product.category = req.body.category;
    product.description=req.body.description;
    product.price = req.body.price;
    product.stock = req.body.stock;
    product.colors = req.body.colors || product.colors;

    await product.save();

    res.status(200).json({
      message: "Product updated successfully",
      product
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};


export const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

  export default router;