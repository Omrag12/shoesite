import { Container, Row, Col, Button,Nav, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

const Cart = ({ cart, removeFromCart, increaseQty, decreaseQty }) => {
  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );
  const shipping = cart.length > 0 ? 99 : 0;
  const total = subtotal + shipping;

  return (
    
    <Container className="my-5">
        <div className="container text-center mt-6 mb-1 pt-3">
        <h1 className="fw-bold mb-1">Shopping Cart</h1>

        <p className="text-muted mb-4">
          <Nav.Link
            as={Link}
            to="/"
            className="d-inline p-0 text-decoration-none text-muted"
          >
            Home
          </Nav.Link>
          <span className="mx-2">/</span>
          <span style={{ color: "#ff7a00" }}>Shopping Cart</span>
        </p>
      </div>
      {/*<h2 className="fw-bold text-center mt-5 mb-9">Shopping Cart</h2>*/}

      {cart.length === 0 ? (
        <p className="text-center text-muted fs-5">Your cart is empty.</p>
      ) : (
        <Row>
          {/* LEFT SIDE – CART ITEMS */}
          <Col lg={8}>
            {cart.map((item) => (
              <Card
                key={item._id}
                className="mb-4 border-0 shadow-sm"
              >
                <Card.Body>
                  <Row className="align-items-center">
                    <Col md={3}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="img-fluid rounded"
                      />
                    </Col>

                    <Col md={4}>
                      <h6 className="fw-bold mb-1">{item.name}</h6>
                      <small className="text-muted">
                        ₹{item.price}
                      </small>
                    </Col>

                    <Col md={3} className="text-center">
                      <Button
                        size="sm"
                        variant="outline-secondary"
                        onClick={() => decreaseQty(item._id)}
                      >
                        −
                      </Button>
                      <span className="mx-3 fw-bold">
                        {item.qty}
                      </span>
                      <Button
                        size="sm"
                        variant="outline-secondary"
                        onClick={() => increaseQty(item._id)}
                      >
                        +
                      </Button>
                    </Col>

                    <Col md={2} className="text-end">
                      <p className="fw-bold mb-2">
                        ₹{item.price * item.qty}
                      </p>
                      <Button
                        size="sm"
                        variant="outline-danger"
                        onClick={() => removeFromCart(item._id)}
                      >
                        ✕
                      </Button>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            ))}
          </Col>

          {/* RIGHT SIDE – SUMMARY */}
          <Col lg={4}>
            <Card className="border-0 shadow-sm">
              <Card.Body>
                <h5 className="fw-bold mb-4">Cart Summary</h5>

                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping</span>
                  <span>₹{shipping}</span>
                </div>

                <hr />

                <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>

                <Button
                  variant="dark"
                  size="lg"
                  className="w-100"
                >
                   <Nav.Link as={Link} to="/Checkout"> Proceed To Checkout</Nav.Link>
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default Cart;
