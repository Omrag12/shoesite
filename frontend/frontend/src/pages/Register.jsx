import { useState } from "react";
import { Form, Button, Card, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000";

      await axios.post(`${apiUrl}/auth/register`, {
        name,
        email,
        password,
      });

      setSuccess("Registration successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{ background: "linear-gradient(to right, #ff7e5f, #feb47b)" }}
    >
      <Card
        className="p-4 shadow-lg"
        style={{
          borderRadius: "15px",
          maxWidth: "400px",
          width: "100%",
        }}
      >
        <Card.Body>
          <h2 className="text-center mb-4 fw-bold">Register</h2>

          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}

          <Form onSubmit={handleRegister}>
            <Form.Control
              type="text"
              placeholder="Name"
              className="mb-3 rounded-3 p-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <Form.Control
              type="email"
              placeholder="Email"
              className="mb-3 rounded-3 p-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Form.Control
              type="password"
              placeholder="Password"
              className="mb-3 rounded-3 p-2"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="text-end mb-3">
              <a
                href="/login"
                className="text-decoration-none fw-semibold"
                style={{ color: "#000" }}
              >
                Already have an account?
              </a>
            </div>

            <Button
              type="submit"
              className="w-100 rounded-3 fw-bold"
              style={{ background: "#ff7e5f", border: "none" }}
              disabled={loading}
            >
              {loading ? "Registering..." : "Register"}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Register;
