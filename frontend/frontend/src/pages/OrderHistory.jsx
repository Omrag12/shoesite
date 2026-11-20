import React, { useEffect, useState } from "react";
import {
  Container,
  Table,
  Badge,
  Alert,
  Spinner,
  Button,
  Card,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import axios from "axios";

const statusColors = {
  pending: "warning",
  paid: "primary",
  shipped: "info",
  delivered: "success",
  cancelled: "danger",
};

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000";
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Please login to view your orders.");
        setLoading(false);
        return;
      }

      try {
        const { data } = await axios.get(`${apiUrl}/api/orders/myorders`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load order history.",
        );
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" /> Loading orders...
      </div>
    );

  if (error)
    return (
      <Alert variant="danger" className="mt-5 text-center">
        {error}
      </Alert>
    );

  if (orders.length === 0)
    return <h3 className="text-center mt-5">No orders found.</h3>;

  return (
    <Container style={{ marginTop: "100px", marginBottom: "50px" }}>
      <h2 className="mb-3">My Order History </h2>

      <Card.Body>
        <Table striped bordered hover responsive className="mt-3">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date Placed</th>
              <th>Status</th>
              <th>Total Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order.orderId}</td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td>
                  <Badge
                    bg={statusColors[order.status.toLowerCase()] || "secondary"}
                  >
                    {order.status}
                  </Badge>
                </td>
                <td>₹{order.total.toFixed(2)}</td>
                <td>
                  <Link to={`/orders/${order.orderId}`}>
                    <Button variant="outline-dark" size="sm">
                      View Details
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Container>
  );
};

export default OrderHistory;
