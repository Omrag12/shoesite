import Product from "./models/Product.js";
import products from "../frontend/frontend/src/data/products.js";

await Product.insertMany(products);
console.log("Products added");
