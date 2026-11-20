import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Spinner,
  Badge,
  Alert,
  Row,
  Col,
  Image,
  ProgressBar,
  Button,
} from "react-bootstrap";
import axios from "axios";

const OrderDetails = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState(false);

  const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000";
  const token = localStorage.getItem("token");

  /* ================= FETCH ORDER ================= */
  useEffect(() => {
    if (!token) {
      setError("You must be logged in to view this order.");
      setLoading(false);
      return;
    }

    const fetchOrder = async () => {
      try {
        const { data } = await axios.get(
          `${apiUrl}/api/orders/${orderId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setOrder(data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load order details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId, token]);

  /* ================= HELPERS ================= */

  const statusSteps = [
    "Order Confirmed",
    "shipped",
    "delivered",
  ];

  const currentStepIndex = statusSteps.indexOf(order?.status);

  const progressPercent =
    currentStepIndex >= 0
      ? ((currentStepIndex + 1) / statusSteps.length) * 100
      : 0;

  const getStatusColor = (status) => {
    switch (status) {
      case "Order Confirmed":
        return "warning";
      case "shipped":
        return "info";
      case "delivered":
        return "success";
      default:
        return "secondary";
    }
  };

  const canCancel =
    order?.status === "pending" || order?.status === "paid";

  /* ================= CANCEL ORDER ================= */


  /* ================= UI STATES ================= */

  if (loading)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
        <p className="mt-2">Loading order details...</p>
      </div>
    );

  if (error)
    return (
      <Alert variant="danger" className="mt-5 text-center">
        {error}
      </Alert>
    );

  if (!order)
    return <h4 className="text-center mt-5">Order not found</h4>;

  /* ================= UI ================= */

  return (
    <Container fluid className="bg-light min-vh-100 py-4">
      <Container style={{ marginTop: "70px", marginBottom: "50px" }}>
        <div className="bg-white rounded shadow-sm p-4">

          {/* HEADER */}
          <div className="mb-4 border-bottom pb-3 d-flex justify-content-between align-items-center">
            <div>
              <h3 className="fw-bold mb-1">Order Details</h3>
              <small className="text-muted">
                Track your order and payment status
              </small>
            </div>

          </div>

          {/* SUMMARY */}
          <section className="mb-4">
            <Row className="gy-3">
              <Col md={3}>
                <small className="text-muted">Order ID</small>
                <div className="fw-semibold">{order.orderId}</div>
              </Col>

              <Col md={3}>
                <small className="text-muted">Placed On</small>
                <div className="fw-semibold">
                  {new Date(order.createdAt).toLocaleDateString()}
                </div>
              </Col>

              <Col md={3}>
                <small className="text-muted">Status</small>
                <div>
                  <Badge bg={getStatusColor(order.status)}>
                    {order.status.toUpperCase()}
                  </Badge>
                </div>
              </Col>

              <Col md={3}>
                <small className="text-muted">Total Amount</small>
                <div className="fw-semibold">
                  ₹{order.total.toFixed(2)}
                </div>
              </Col>
            </Row>
          </section>

          {/* DELIVERY PROGRESS */}
          {order.status !== "cancelled" && (
            <section className="mb-4">
              <h6 className="fw-semibold mb-3">Order Progress</h6>

              <div className="d-flex justify-content-between mb-2">
                {statusSteps.map((status, index) => (
                  <div key={status} className="text-center flex-fill">
                    <div
                      className={`rounded-circle mx-auto mb-1 ${
                        index <= currentStepIndex
                          ? "bg-success"
                          : "bg-secondary"
                      }`}
                      style={{ width: 18, height: 18 }}
                    />
                    <small
                      className={
                        index <= currentStepIndex
                          ? "fw-semibold"
                          : "text-muted"
                      }
                    >
                      {status}
                    </small>
                  </div>
                ))}
              </div>

              <ProgressBar
                now={progressPercent}
                className="rounded"
                style={{ height: "8px" }}
              />
            </section>
          )}

          {/* SHIPPING INFO */}
          <section className="mb-4 border rounded p-3 bg-light">
            <h6 className="fw-semibold mb-2">Shipping Information</h6>
            <p className="mb-1">
              {order.user?.firstName} {order.user?.lastName}
            </p>
            <p className="mb-1">{order.user?.email}</p>
            <p className="mb-1">{order.user?.phone}</p>
            <p className="mb-0">{order.user?.address}</p>
          </section>

          {/* PRICE DETAILS */}
          <section className="mb-4 border rounded p-3 bg-light">
            <h6 className="fw-semibold mb-2">Price Details</h6>

            <Row className="mb-1">
              <Col>Subtotal</Col>
              <Col className="text-end">
                ₹{order.total.toFixed(2)}
              </Col>
            </Row>

            <Row className="mb-1">
              <Col>Delivery Charges</Col>
              <Col className="text-end">
                ₹{order.deliveryCharges || 0}
              </Col>
            </Row>

            <hr />

            <Row>
              <Col className="fw-semibold">Total</Col>
              <Col className="text-end fw-semibold">
                ₹{order.total.toFixed(2)}
              </Col>
            </Row>
          </section>

          {/* PRODUCTS */}
          <section>
            <h6 className="fw-semibold mb-3">Products</h6>

            {order.cart?.map((item) => (
              <div
                key={item._id}
                className="d-flex align-items-center p-3 mb-3 border rounded"
              >
                <Image
                  src={item.image}
                  rounded
                  style={{
                    width: 90,
                    height: 90,
                    objectFit: "contain",
                  }}
                />

                <div className="ms-3 flex-grow-1">
                  <p className="mb-1 fw-semibold">{item.name}</p>
                  <small className="text-muted">
                    Qty: {item.qty}
                  </small>
                </div>

                <div className="fw-semibold">
                  ₹{item.price * item.qty}
                </div>
              </div>
            ))}
          </section>

        </div>
      </Container>
    </Container>
  );
};

export default OrderDetails;
