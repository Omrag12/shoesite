import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import MenShoes from "./pages/MenShoes";
import WomenShoes from "./pages/WomenShoes";
import KidShoes from "./pages/KidShoes";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Aboutus from "./pages/Aboutus";
import Wishlist from "./pages/Wishlist";
import Contactus from "./pages/Contactus";
import Checkout from "./pages/Checkout";
import AdminDashboard from "./pages/AdminDashboard";
import OrderSuccess from "./pages/OrderSuccess";
import OrderDetails from "./pages/OrderDetails";
import OrderHistory from "./pages/OrderHistory";
import TermsAndConditions from"./pages/terms";
import NewArrivals from "./pages/NewArrivals";
import OurStores from "./pages/OurStores";
import BestDeals from "./pages/BestDeals";
import axios from "axios";
function App() {

  // Initialize cart from localStorage
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [wishlist, setWishlist] = useState([]);
  const token = localStorage.getItem("token");
  console.log("Token value before API call:", token)

  // Add this inside your App function to save the cart whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);


  useEffect(() => {
    if (token) {
      axios.get("http://localhost:5000/auth/wishlist", {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => setWishlist(res.data))
        .catch(err => console.log(err));
    }
  }, [token]);

  const toggleWishlist = async (product) => {
    if (!token) return window.location.href = "/login";;

    try {
      const { data } = await axios.post(
        "http://localhost:5000/auth/wishlist/toggle",
        { productId: product._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setWishlist(data);

      const isAdded = data.some(item => item._id === product._id);
      isAdded ? toast.success("Added to wishlist ❤️") : toast.info("Removed from wishlist");
    } catch (error) {
      toast.error("Wishlist sync failed");
    }
  };
  // Add product to cart
  const addToCart = (product) => {
    const exists = cart.find((p) => p._id === product._id);

    if (exists) {
      setCart(
        cart.map((p) =>
          p._id === product._id ? { ...p, qty: p.qty + 1 } : p
        )
      );
      toast.info("Quantity updated in cart");
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
      toast.success("Added to cart 🛒");
    }
  };

  const removeFromCart = (_id) => {
    setCart(cart.filter((p) => p._id !== _id));
  };

  const increaseQty = (_id) => {
    setCart(
      cart.map((item) =>
        item._id === _id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (_id) => {
    setCart(
      cart
        .map((item) =>
          item._id === _id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  return (
    <BrowserRouter>
      <Header cart={cart} wishlist={wishlist} />
      <Routes>
        <Route path="/" element={<Home wishlist={wishlist}
          toggleWishlist={toggleWishlist} addToCart={addToCart} />} />
        <Route
          path="/products/men"
          element={<MenShoes wishlist={wishlist}
            toggleWishlist={toggleWishlist} addToCart={addToCart} />}
        />
        <Route
          path="/products/women"
          element={<WomenShoes wishlist={wishlist}
            toggleWishlist={toggleWishlist} addToCart={addToCart} />}
        />
        <Route
          path="/products/kids"
          element={<KidShoes wishlist={wishlist}
            toggleWishlist={toggleWishlist} addToCart={addToCart} />}
        />
        <Route
          path="/product/:id"
          element={<ProductDetails addToCart={addToCart} />}
        />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />
          }
        />
        <Route
          path="/wishlist"
          element={
            <Wishlist
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              addToCart={addToCart}
            />
          }
        />
        <Route
          path="/Checkout"
          element={<Checkout cart={cart} setCart={setCart} />}
        />
        <Route
  path="/products/sale"
  element={<BestDeals addToCart={addToCart} />}
/>

        {/*<Route path="/search" element={<SearchResults />}/>*/}

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/About" element={<Aboutus />} />
        <Route path="/order-success/:orderId" element={<OrderSuccess />} />
        <Route path="/orders/:orderId" element={<OrderDetails />} />
        <Route path="/my-orders" element={<OrderHistory />} />
        <Route path="/Contact" element={<Contactus />} />
        <Route path="/terms" element={<TermsAndConditions/>} />
        <Route path="/products/new" element={<NewArrivals />} />
        <Route path="/stores" element={<OurStores />} />
        

      </Routes>
      <Footer />
      <ToastContainer position="top-right" autoClose={2000} />
    </BrowserRouter>

  );
}

export default App;
