import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Form, Button, ListGroup, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Checkout = ({ cart, setCart }) => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // 🔐 AUTH GUARD (ON LOAD)
  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true });
    }
  }, [navigate, token]);

  // 🧾 FORM STATE
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  // 🧮 PRICE CALCULATION
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = cart.length > 0 ? 99 : 0;
  const total = subtotal + shipping;

  // 🚫 STOP RENDER IF NOT AUTHORIZED
  if (!token) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );
  }

  // 📦 PLACE ORDER
  const placeOrder = async () => {
    if (!firstName || !lastName || !email || !phone || !address) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/orders/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            user: { firstName, lastName, email, phone, address },
            cart,
            total,
          }),
        }
      );

      const data = await response.json();

      // ❌ TOKEN INVALID / EXPIRED
      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        alert("Session expired. Please login again.");
        navigate("/login");
        return;
      }

      if (!response.ok) {
        alert(data.message || "Failed to place order");
        return;
      }

      // ✅ SUCCESS
      setCart([]);
      navigate(`/order-success/${data.orderId}`);

    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // 🖥️ UI
  return (
    <Container className="my-5">
      <h2 className="text-center fw-bold mb-5">Checkout</h2>

      <Row>
        {/* LEFT */}
        <Col lg={8}>
          <Card className="p-4 shadow-sm mb-4">
            <h5 className="fw-bold mb-4">
              <span className="text-primary me-2">1</span>
              Personal Information
            </h5>

            <Form>
              <Row>
                <Col md={6} className="mb-3">
                  <Form.Label>First Name</Form.Label>
                  <Form.Control value={firstName} onChange={e => setFirstName(e.target.value)} />
                </Col>

                <Col md={6} className="mb-3">
                  <Form.Label>Last Name</Form.Label>
                  <Form.Control value={lastName} onChange={e => setLastName(e.target.value)} />
                </Col>
              </Row>

              <Row>
                <Col md={6} className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" value={email} onChange={e => setEmail(e.target.value)} />
                </Col>

                <Col md={6} className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control value={phone} onChange={e => setPhone(e.target.value)} />
                </Col>
              </Row>

              <Form.Group>
                <Form.Label>Address</Form.Label>
                <Form.Control as="textarea" rows={3} value={address} onChange={e => setAddress(e.target.value)} />
              </Form.Group>
            </Form>
          </Card>
        </Col>

        {/* RIGHT */}
        <Col lg={4}>
          <Card className="p-4 shadow-sm">
            <h5 className="fw-bold mb-3">Order Summary</h5>

            <ListGroup variant="flush">
              {cart.map(item => (
                <ListGroup.Item key={item._id}>
                  <div className="d-flex gap-3">
                    <img src={item.image} alt={item.name} width="60" />
                    <div className="flex-grow-1">
                      <p className="mb-1 fw-semibold">{item.name}</p>
                      <small>Qty: {item.qty}</small>
                    </div>
                    <strong>₹{item.price * item.qty}</strong>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>

            <hr />

            <div className="d-flex justify-content-between">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="d-flex justify-content-between">
              <span>Shipping</span>
              <span>₹{shipping}</span>
            </div>

            <div className="d-flex justify-content-between fw-bold fs-5 mt-2">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <Button className="w-100 mt-4" size="lg" disabled={loading} onClick={placeOrder}>
              {loading ? "Placing Order..." : "Place Order"}
            </Button>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Checkout;
