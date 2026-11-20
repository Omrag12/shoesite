import React from "react";
import { Container, Card, Button } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import { CheckCircleFill } from "react-bootstrap-icons";

const OrderSuccess = () => {
  const { orderId } = useParams();

  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
      }}
    >
      <Card
        className="border-0 shadow-lg p-5 text-center"
        style={{ maxWidth: "500px", width: "100%" }}
      >
        <div className="d-flex justify-content-center mb-4">
          <CheckCircleFill size={80} className="text-success" />
        </div>

        <p className="fw-semibold">
          Order ID: <span className="text-success">{orderId}</span>
        </p>

        <h2 className="fw-bold mb-3">Order Placed Successfully!</h2>

        <p className="text-muted mb-4">
          Thank you for your purchase. Your order has been placed and is being
          processed.
        </p>

        <div className="d-grid gap-3">
          <Link to="/home">
            <Button variant="dark" size="lg">
              Continue Shopping
            </Button>
          </Link>

          <Link to={`/orders/${orderId}`}>
            <Button variant="outline-dark">View My Order Details</Button>
          </Link>
        </div>
      </Card>
    </Container>
  );
};

export default OrderSuccess;
