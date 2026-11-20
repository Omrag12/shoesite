import { useState, useEffect, useRef } from "react";
import {
  Navbar,
  Nav,
  Container,
  Badge,
  Button,
  Dropdown,
} from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiSearch, FiShoppingCart, FiHeart, FiUser } from "react-icons/fi";
import axios from "axios";
import "./Header.css";

const Header = ({ cart, wishlist }) => {
  const [showSearch, setShowSearch] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);

  const wishlistCount = wishlist?.length || 0;

  const searchRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = window.innerWidth < 992;

  /* ================= SEARCH (DEBOUNCED AXIOS) ================= */
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/product/search?q=${searchQuery}`,
        );
        setSearchResults(res.data);
        setActiveIndex(-1);
      } catch (error) {
        console.error(error);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  /* ================= KEYBOARD NAVIGATION ================= */
  const handleKeyDown = (e) => {
    if (!searchResults.length) return;

    if (e.key === "ArrowDown") {
      setActiveIndex((prev) =>
        prev < searchResults.length - 1 ? prev + 1 : prev,
      );
    }

    if (e.key === "ArrowUp") {
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : prev));
    }

    if (e.key === "Enter" && activeIndex >= 0) {
      navigate(`/product/${searchResults[activeIndex]._id}`);
      setSearchResults([]);
      setSearchQuery("");
      setShowSearch(false);
    }
  };

  /* ================= CLICK OUTSIDE CLOSE ================= */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchResults([]);
        setShowSearch(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ================= LOGIN STATUS ================= */
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [location.pathname]);

  /* ================= NAVBAR SCROLL EFFECT ================= */
  useEffect(() => {
    if (location.pathname === "/" || location.pathname === "/home") {
      const handleScroll = () => {
        const hero = document.getElementById("hero-carousel");
        const navbar = document.querySelector(".main-navbar");

        if (!hero || !navbar) return;

        if (window.scrollY > hero.offsetHeight - 50) {
          navbar.classList.add("scrolled");
        } else {
          navbar.classList.remove("scrolled");
        }
      };

      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }

    const navbar = document.querySelector(".main-navbar");
    if (navbar) navbar.classList.remove("scrolled");
  }, [location.pathname]);

  /* ================= CART ================= */
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/login");
  };

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className="main-navbar"
      data-bs-theme="dark"
    >
      <Container>
        {/* Logo */}
        <Navbar.Brand as={Link} to="/" className="brand-logo">
          👟 ShoeStore
        </Navbar.Brand>

        <Navbar.Toggle />
        <Navbar.Collapse>
          {/* Nav Links */}
          <Nav className="mx-auto nav-links">
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/products/men">
              Men
            </Nav.Link>
            <Nav.Link as={Link} to="/products/women">
              Women
            </Nav.Link>
            <Nav.Link as={Link} to="/products/kids">
              Kids
            </Nav.Link>
            <Nav.Link as={Link} to="/about">
              About Us
            </Nav.Link>
            <Nav.Link as={Link} to="/contact">
              Contact Us
            </Nav.Link>
          </Nav>

          {/* Search */}
          <div ref={searchRef} style={{ position: "relative" }}>
            {showSearch ? (
              <>
                <input
                  className="search-input"
                  placeholder="Search shoes..."
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                />

                {searchResults.length > 0 && (
                  <div
                    style={{
                      position: "absolute",
                      top: "45px",
                      right: 0,
                      width: "280px",
                      background: "#fff",
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                      zIndex: 1000,
                      maxHeight: "320px",
                      overflowY: "auto",
                    }}
                  >
                    {searchResults.map((item, index) => (
                      <div
                        key={item._id}
                        onClick={() => navigate(`/product/${item._id}`)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          padding: "8px",
                          cursor: "pointer",
                          background:
                            activeIndex === index ? "#f1f1f1" : "#fff",
                          borderBottom: "1px solid #eee",
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{
                            width: "40px",
                            height: "40px",
                            objectFit: "cover",
                            borderRadius: "6px",
                          }}
                        />
                        <span style={{ color: "#000", fontSize: "14px" }}>
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <Button className="icon-btn" onClick={() => setShowSearch(true)}>
                <FiSearch size={20} />
              </Button>
            )}
          </div>

          {/* Wishlist */}
          <Button
            className="icon-btn ms-2 position-relative"
            onClick={() => {
              if (!isLoggedIn) {
                navigate("/login");
              } else {
                navigate("/wishlist");
              }
            }}
          >
            <FiHeart size={20} />
            {wishlistCount > 0 && (
              <Badge
                bg="danger"
                className="position-absolute top-0 start-100 translate-middle p-1 rounded-circle"
                style={{ fontSize: "10px" }}
              >
                {wishlistCount}
              </Badge>
            )}
          </Button>

          {/* Cart */}
          <Button
            className="icon-btn ms-2 position-relative"
            as={Link}
            to="/cart"
          >
            <FiShoppingCart size={20} />
            {cartCount > 0 && (
              <Badge
                bg="danger"
                className="position-absolute top-0 start-100 translate-middle p-1 rounded-circle"
                style={{ fontSize: "10px" }}
              >
                {cartCount}
              </Badge>
            )}
          </Button>

          {/* Profile */}
          <Dropdown align="end" className="ms-2">
            <Dropdown.Toggle className="icon-btn profile-btn">
              <FiUser size={22} />
            </Dropdown.Toggle>

            <Dropdown.Menu>
              {!isLoggedIn ? (
                <>
                  <Dropdown.Item as={Link} to="/login">
                    Login
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/login">
                    My Orders
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/register">
                    Register
                  </Dropdown.Item>
                </>
              ) : (
                <>
                  <Dropdown.Item disabled>👋 {user?.email}</Dropdown.Item>
                  <Dropdown.Item as={Link} to="/my-orders">
                    My Orders
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout} className="text-danger">
                    Logout
                  </Dropdown.Item>
                </>
              )}
            </Dropdown.Menu>
          </Dropdown>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
