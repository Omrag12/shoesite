import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Button,
  Form,
  Badge,
  Spinner,
  Modal,
} from "react-bootstrap";
import axios from "axios";
import InnerImageZoom from "react-inner-image-zoom";
import "react-inner-image-zoom/lib/styles.min.css";

const ProductDetails = ({ addToCart }) => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showZoom, setShowZoom] = useState(false);

  useEffect(() => {
    const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000";

    axios
      .get(`${apiUrl}/product/${id}`)
      .then((res) => {
        const data = res.data;
        setProduct(data);

        const firstColor = data?.colors?.[0] || null;
        setSelectedColor(firstColor);
        setMainImage(data?.images?.[firstColor]?.[0] || data?.image || null);

        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load product");
        setLoading(false);
      });
  }, [id]);

  if (loading)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" /> Loading...
      </div>
    );

  if (error) return <h3 className="text-center mt-5">{error}</h3>;
  if (!product) return <h3 className="text-center mt-5">Product not found</h3>;

  const colorImages = product.images?.[selectedColor] || [];

  const handleColorChange = (color) => {
    setSelectedColor(color);
    setMainImage(product.images?.[color]?.[0] || product.image);
  };

  return (
    <Container
      className="mt-5 pt-4"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <Row className="gx-5">
        {/* IMAGE SECTION */}
        <Col md={6}>
          <div
            onClick={() => setShowZoom(true)}
            style={{
              height: 420,
              border: "1px solid #e9e9ed",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "zoom-in",
              backgroundColor: "#fff",
            }}
          >
            {mainImage && (
              <img
                src={mainImage}
                alt="product"
                style={{
                  maxHeight: "90%",
                  maxWidth: "90%",
                  objectFit: "contain",
                }}
              />
            )}
          </div>

          {/* THUMBNAILS */}
          <div
            style={{
              display: "flex",
              gap: 10,
              marginTop: 16,
              flexWrap: "wrap",
            }}
          >
            {colorImages.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt="thumb"
                onClick={() => setMainImage(img)}
                style={{
                  width: 70,
                  height: 70,
                  objectFit: "cover",
                  cursor: "pointer",
                  border:
                    mainImage === img
                      ? "2px solid #ff3f6c"
                      : "1px solid #d4d5d9",
                  borderRadius: 6,
                  padding: 4,
                }}
              />
            ))}
          </div>
        </Col>

        {/* DETAILS */}
        <Col md={6}>
          <h2 style={{ fontWeight: 600, fontSize: 22, color: "#282c3f" }}>
            {product.name}
          </h2>

          <h4
            style={{
              marginTop: 8,
              fontWeight: 600,
              color: "#282c3f",
            }}
          >
            ₹{product.price}
          </h4>

          <p style={{ marginTop: 12, fontSize: 14, color: "#535766" }}>
            {product.description}
          </p>

          {/* COLOR */}
          {product.colors?.length > 0 && (
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>COLOR</div>

              <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => handleColorChange(color)}
                    style={{
                      padding: "6px 14px",
                      fontSize: 12,
                      borderRadius: 20,
                      border:
                        selectedColor === color
                          ? "1px solid #ff3f6c"
                          : "1px solid #d4d5d9",
                      background: selectedColor === color ? "#ff3f6c" : "#fff",
                      color: selectedColor === color ? "#fff" : "#282c3f",
                      cursor: "pointer",
                    }}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* QUANTITY */}
          <div style={{ marginTop: 24 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>QUANTITY</div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginTop: 8,
              }}
            >
              <Button
                size="sm"
                variant="outline-dark"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                −
              </Button>

              <Form.Control
                type="number"
                value={quantity}
                min={1}
                style={{ width: 70, textAlign: "center" }}
                onChange={(e) =>
                  setQuantity(Math.max(1, Number(e.target.value)))
                }
              />

              <Button
                size="sm"
                variant="outline-dark"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </Button>
            </div>
          </div>

          {/* STOCK */}
          <div style={{ marginTop: 16 }}>
            {product.stock ? (
              <Badge bg="success">IN STOCK</Badge>
            ) : (
              <Badge bg="danger">OUT OF STOCK</Badge>
            )}
          </div>

          {/* ADD TO CART */}
          <Button
            disabled={!product.stock}
            style={{
              marginTop: 24,
              width: "100%",
              backgroundColor: "#282c3f",
              border: "none",
              padding: "12px 0",
              fontWeight: 600,
            }}
            onClick={() => addToCart(product, quantity)}
          >
            ADD TO CART
          </Button>

          {/* POLICIES */}
          <div style={{ marginTop: 28, fontSize: 13, color: "#535766" }}>
            <p>✔ 100% Original Products</p>
            <p>🚚 Free Delivery on orders above ₹999</p>
            <p>↩ Easy 7 Days Return</p>
          </div>
        </Col>
      </Row>

      {/* ZOOM MODAL */}
      <Modal
        show={showZoom}
        onHide={() => setShowZoom(false)}
        size="xl"
        centered
      >
        <Modal.Body className="p-0">
          <InnerImageZoom
            src={mainImage}
            zoomSrc={mainImage}
            zoomType="hover"
            zoomScale={2}
          />
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default ProductDetails;
