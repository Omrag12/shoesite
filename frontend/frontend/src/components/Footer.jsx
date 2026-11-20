import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  const linkStyle = {
    color: "#ccc",
    textDecoration: "none",
    fontSize: "14px",
    display: "block",
    marginBottom: "6px",
  };

  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-4">
      <Container>
        <Row className="gy-4">
          {/* Brand / Contact */}
          <Col xs={12} md={6} lg={3}>
            <h5 className="fw-bold">ShoeCart</h5>
            <p className="small text-secondary">
              High-quality shoes for men, women & kids.
            </p>
            <p className="small mb-1">
              <strong>Phone:</strong> +91 80045 67898
            </p>
            <p className="small mb-0">
              <strong>Email:</strong> shoestore@gmail.com
            </p>
          </Col>

          {/* Products */}
          <Col xs={6} md={6} lg={3}>
            <h6 className="fw-bold">Products</h6>
            <Link to="/products/men" style={linkStyle}>Men Shoes</Link>
            <Link to="/products/women" style={linkStyle}>Women Shoes</Link>
            <Link to="/products/kids" style={linkStyle}>Kids Shoes</Link>
            <Link to="/products/new" style={linkStyle}>New Arrivals</Link>
            <Link to="/products/sale" style={linkStyle}>Best Deals</Link>
           
          </Col>

          {/* Company */}
          <Col xs={6} md={6} lg={3}>
            <h6 className="fw-bold">Company</h6>
            <Link to="/about" style={linkStyle}>About Us</Link>
            <Link to="/contact" style={linkStyle}>Contact Us</Link>
            <Link to="/my-orders" style={linkStyle}>Delivery Info</Link>
            <Link to="/terms" style={linkStyle}>Legal Notice</Link>
            <Link to="/stores" style={linkStyle}>Our Stores</Link>
          </Col>

          {/* Social */}
          <Col xs={12} md={6} lg={3}>
            <h6 className="fw-bold">Follow Us</h6>
            <div className="d-flex gap-3 mt-3">
              {[FaFacebookF, FaTwitter, FaYoutube, FaInstagram].map(
                (Icon, index) => (
                  <span
                    key={index}
                    style={{
                      cursor: "pointer",
                      color: "#ccc",
                      fontSize: "18px",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = "#fff")}
                    onMouseLeave={(e) => (e.target.style.color = "#ccc")}
                  >
                    <Icon />
                  </span>
                )
              )}
            </div>
          </Col>
        </Row>

        <hr className="border-secondary my-4" />

        {/* Bottom */}
        <Row>
          <Col className="text-center small text-secondary">
            <p className="mb-1">© 2026 ShoeCart. All Rights Reserved.</p>
            <p className="mb-0">Pune, MH 411005 – India</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
