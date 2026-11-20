import { useState, useEffect } from "react";
import { Form, Button, Card, Alert } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setIsLoggedIn(true);
  }, []);

  const handleLogin = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000";

    const res = await axios.post(
      `${apiUrl}/auth/login`,
      { email, password }
    );

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    setIsLoggedIn(true);
    navigate("/");
  } catch (err) {
    setError(err.response?.data?.message || "Login failed");
  } finally {
    setLoading(false);
  }
};


  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{
        background: `radial-gradient(circle at top left, #ffecd2, #fcb69f),
        repeating-linear-gradient(
          45deg,
          transparent,
          transparent 20px,
          rgba(0,0,0,0.02) 20px,
          rgba(0,0,0,0.02) 40px
        )`,
      }}
    >
      <Card
        className="p-4 shadow-lg"
        style={{
          borderRadius: "15px",
          maxWidth: "400px",
          width: "100%",
          backgroundColor: "#ffffff",
          border: "2px solid #ff7e5f",
        }}
      >
        <Card.Body>
          <h2 className="text-center mb-4 fw-bold">Login</h2>

          {error && <Alert variant="danger">{error}</Alert>}

          {!isLoggedIn ? (
            <Form onSubmit={handleLogin}>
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
                className="mb-2 rounded-3 p-2"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <div className="text-end mb-3">
                <a
                  href="/forgot-password"
                  className="text-decoration-none fw-semibold"
                  style={{ color: "#ff7e5f" }}
                >
                  Forgot Password?
                </a>
              </div>

              <Button
                type="submit"
                className="w-100 rounded-3 fw-bold"
                style={{ background: "#ff7e5f", border: "none" }}
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </Button>
            </Form>
          ) : (
            <Button
              variant="outline-danger"
              className="w-100 fw-bold"
              onClick={handleLogout}
            >
              Logout
            </Button>
          )}

          {!isLoggedIn && (
            <div className="text-center mt-3">
              <a
                href="/register"
                className="text-decoration-none fw-semibold"
                style={{ color: "#ff7e5f" }}
              >
                Sign Up
              </a>
            </div>
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default Login;
