import React from "react";
import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FiTrash2, FiShoppingCart } from "react-icons/fi";
import { FaEye } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";


const Wishlist = ({ wishlist = [], toggleWishlist, addToCart }) => {
  const [hover, setHover] = useState(false);
  const navigate = useNavigate();
  return (
    <Container style={{ marginTop: "120px", marginBottom: "50px" }}>
      <h2 className="mb-4">My Wishlist ({wishlist.length})</h2>

      {wishlist.length === 0 ? (
        <div className="text-center py-5">
          <h4>Your wishlist is empty!</h4>
          <Link to="/" className="btn btn-dark mt-3">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <Row>
          {wishlist.map((item) => (
            <Col key={item._id} xs={12} sm={6} md={4} lg={3} className="mb-4">
              <Card className="h-100 shadow-sm border-0">
                <Card.Img
                  src={item.image}
                  style={{ height: "220px", objectFit: "contain" }}
                  onClick={() => navigate(`/product/${item._id}`)}
                />
                <Card.Body>
                  <Card.Title style={{ fontSize: "1rem" }}>
                    {item.name}
                  </Card.Title>

                  <Card.Text className="fw-bold">₹{item.price}</Card.Text>

                  <div className="d-flex gap-2">
                    <Button
                      variant="outline-danger"
                      onClick={() => toggleWishlist(item)}
                    >
                      <FiTrash2 />
                    </Button>

                    <Button variant="dark" onClick={() => addToCart(item)}>
                      <FiShoppingCart /> Add to Cart
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default Wishlist;
