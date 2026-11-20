import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import about_us from "../assets/shoes/about_us.jpeg";
import { BsTruck } from "react-icons/bs";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaTelegramPlane,
  FaLinkedinIn,
  FaPinterestP,
} from "react-icons/fa";

<BsTruck size={40} color="#ff7a00" />;

function Aboutus() {
  return (
    <div>
      {/* ===== Page Title ===== */}
      <div className="container text-center mt-5 mb-1 pt-3">
        <h1 className="fw-bold mb-1">About Us</h1>

        <p className="text-muted mb-4">
          <Nav.Link
            as={Link}
            to="/"
            className="d-inline p-0 text-decoration-none text-muted"
          >
            Home
          </Nav.Link>
          <span className="mx-2">/</span>
          <span style={{ color: "#ff7a00" }}>About us</span>
        </p>
      </div>

      {/* ===== About Store Section ===== */}
      <div className="container mb-5">
        <div className="card border-0 shadow-sm">
          <div className="row g-0 align-items-center">
            <div className="col-md-5">
              <img
                src={about_us}
                alt="About us"
                className="img-fluid rounded-start w-100"
                style={{ objectFit: "cover", height: "100%" }}
              />
            </div>

            <div className="col-md-7">
              <div className="card-body p-4 p-md-5">
                <h2 className="fw-bold mb-3">About Our Online Store</h2>

                <p className="fw-light mb-3">
                  Our mission is to provide the best & safest products we can
                  get and also products which are in harmony with nature.
                </p>

                <p className="fw-light mb-3">
                  A wonderful serenity has taken possession of my entire soul,
                  like these sweet mornings of spring which I enjoy with my
                  whole heart.
                </p>

                <p className="fw-light mb-0">
                  I am so happy, my dear friend, so absorbed in the exquisite
                  sense of tranquil existence that I feel greater inspiration
                  than ever before.
                  {/* ===== Social Icons ===== */}
                  <div className="d-flex gap-3 mt-4">
                    <a href="#" className="text-dark fs-5">
                      <FaFacebookF />
                    </a>
                    <a href="#" className="text-dark fs-5">
                      <FaTwitter />
                    </a>
                    <a href="#" className="text-dark fs-5">
                      <FaInstagram />
                    </a>
                    <a href="#" className="text-dark fs-5">
                      <FaTelegramPlane />
                    </a>
                    <a href="#" className="text-dark fs-5">
                      <FaLinkedinIn />
                    </a>
                    <a href="#" className="text-dark fs-5">
                      <FaPinterestP />
                    </a>
                  </div>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Why Choose Us ===== */}
      <div className="container my-5">
        <h3 className="fw-bold text-center mb-4">Why Choose Us</h3>

        <div className="row g-4">
          <div className="col-md-3">
            <div className="card text-center border-0 shadow-sm h-100 p-3">
              <i className="bi bi-truck fs-2 text-warning mb-2"></i>
              <h6 className="fw-bold">Free Shipping</h6>
              <p className="text-muted small">
                Free delivery on orders above ₹999
              </p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center border-0 shadow-sm h-100 p-3">
              <i className="bi bi-gift fs-2 text-warning mb-2"></i>
              <h6 className="fw-bold">Weekly Gifts</h6>
              <p className="text-muted small">
                Special gifts for loyal customers
              </p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center border-0 shadow-sm h-100 p-3">
              <i className="bi bi-currency-dollar fs-2 text-warning mb-2"></i>
              <h6 className="fw-bold">Money Back</h6>
              <p className="text-muted small">7 days money-back guarantee</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center border-0 shadow-sm h-100 p-3">
              <i className="bi bi-headset fs-2 text-warning mb-2"></i>
              <h6 className="fw-bold">24/7 Support</h6>
              <p className="text-muted small">Dedicated customer support</p>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Happy Clients ===== */}
      <div className="container my-5">
        <h3 className="fw-bold text-center mb-4">Happy Clients</h3>

        <div className="row text-center">
          <div className="col-md-4">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              className="rounded-circle mb-3"
              width="80"
              alt="client"
            />
            <p className="text-muted small">
              Amazing quality shoes and very fast delivery.
            </p>
            <h6 className="fw-bold mb-0">John Doe</h6>
            <small className="text-warning">Customer</small>
          </div>

          <div className="col-md-4">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              className="rounded-circle mb-3"
              width="80"
              alt="client"
            />
            <p className="text-muted small">
              Stylish designs and very comfortable shoes.
            </p>
            <h6 className="fw-bold mb-0">Sandy Wick</h6>
            <small className="text-warning">Customer</small>
          </div>

          <div className="col-md-4">
            <img
              src="https://randomuser.me/api/portraits/men/76.jpg"
              className="rounded-circle mb-3"
              width="80"
              alt="client"
            />
            <p className="text-muted small">
              Best online shoe store experience.
            </p>
            <h6 className="fw-bold mb-0">Orlando Bloom</h6>
            <small className="text-warning">Customer</small>
          </div>
        </div>
      </div>

      {/* ===== Stats Section ===== */}
      <div className="container my-5">
        <div className="row text-center">
          <div className="col-md-3">
            <h3 className="fw-bold">200+</h3>
            <p className="text-muted">Happy Customers</p>
          </div>
          <div className="col-md-3">
            <h3 className="fw-bold">180+</h3>
            <p className="text-muted">Team Members</p>
          </div>
          <div className="col-md-3">
            <h3 className="fw-bold">24hr</h3>
            <p className="text-muted">Support Available</p>
          </div>
          <div className="col-md-3">
            <h3 className="fw-bold">99%</h3>
            <p className="text-muted">Positive Reviews</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Aboutus;
