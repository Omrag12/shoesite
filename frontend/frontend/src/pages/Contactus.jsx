import React, { useState, useRef } from "react";
import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";
function Contactus() {
  const form = useRef();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_crfdzxl", "template_zmk5qwf", form.current, {
        publicKey: "d0jr4VmRNQgRbtbkV",
      })
      .then(
        () => {
          console.log("SUCCESS!");
        },
        (error) => {
          console.log("FAILED...", error.text);
        },
      );
  };

  return (
    <section className="bg-white py-5">
      <div className="container px-4">
        <div className="row mb-5">
          <div className="col-12">
            <h1 className="text-md-center mt-4 fw-bold mb-1">Contact us</h1>
            <p className="text-md-center mb-4">
              <Nav.Link
                as={Link}
                to="/"
                className="d-inline p-0 text-decoration-none text-muted"
              >
                Home
              </Nav.Link>
              <span className="mx-2">/</span>
              <span style={{ color: "#ff7a00" }}>Contact us</span>
            </p>
          </div>
        </div>
        <div class="container">
          <div class="row">
            <div class="col">
              <div className="col-sm-6 col-lg-12">
                <span className="d-inline-block p-3 text-primary rounded-circle bg-blue-100">
                  {/* SVG icon for email */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    style={{ width: "20px", height: "20px" }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                </span>
                <h2 className="h5 fw-medium text-gray-800">Email</h2>
                <p className="mt-2 text-sm text-muted">
                  Our friendly team is here to help.
                </p>
                <p className="text-sm text-primary">shoestore@gmail.com</p>
              </div>
            </div>
            <div class="col order-5">
              <div className="col-sm-6 col-lg-12">
                <span className="d-inline-block p-3 text-primary rounded-circle bg-blue-100">
                  {/* SVG icon for location */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    style={{ width: "20px", height: "20px" }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                </span>
                <h2 className=" h5 fw-medium text-gray-800">Office</h2>
                <p className="text-sm text-muted">
                  Come say hello at our office HQ.
                </p>
                <p className="text-sm text-primary">Pune, MH 411005 – India</p>
              </div>
            </div>
            <div class="col order-1">
              <div className="col-sm-6 col-lg-12">
                <span className="d-inline-block p-3 text-primary rounded-circle bg-blue-100">
                  {/* SVG icon for phone */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    style={{ width: "20px", height: "20px" }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                </span>
                <h2 className=" h5 fw-medium text-gray-800">Phone</h2>
                <p className=" text-sm text-muted">Mon-Fri from 8am to 5pm.</p>
                <p className=" text-sm text-primary">+918004567898</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info Column (lg-col-3) */}

        <div class="container">
          <div class="row">
            <div class="col-md-6">
              <div className="map-container mt-5 mb-2">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.3374655147823!2d73.7534627!3d18.6038851!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b97c823648e3%3A0x37ef824fe8e2ea6e!2sKasturi%2C%20Shankar%20Kalat%20Nagar%2C%20Wakad%2C%20Pimpri-Chinchwad%2C%20Maharashtra%20411057!5e0!3m2!1sen!2sin!4v1768904584414!5m2!1sen!2sin"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Our Location"
                ></iframe>
              </div>
            </div>
            <div class="col">
              <div className="col">
                <div className="row ">
                  {/* Contact Form */}
                  <div className="col-12">
                    <h3 className="text-md-center mt-4 mb-4 h2 fw-semibold text-gray-800">
                      Get in touch
                    </h3>
                    <h4 className="h4 mb-3">Send us a message</h4>
                    <form ref={form} onSubmit={sendEmail}>
                      {/* Added onSubmit */}
                      <div className="row g-3">
                        <div className="col-md-12">
                          <label htmlFor="fullName" className="form-label">
                            Full Name
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            id="fullName"
                            value={formData.fullName} // Controlled component
                            onChange={handleChange} // Change handler
                            required
                          />
                        </div>
                        <div className="col-12">
                          <label htmlFor="email" className="form-label">
                            Email Address
                          </label>
                          <input
                            type="email"
                            className="form-control"
                            id="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                          />
                        </div>
                        <div className="col-12">
                          <label htmlFor="message" className="form-label">
                            Your Message
                          </label>
                          <textarea
                            className="form-control"
                            id="message"
                            rows={4}
                            value={formData.message}
                            onChange={handleChange}
                            required
                          ></textarea>
                        </div>
                        <div className="col-12">
                          <button type="submit" onChange={sendEmail}className="btn btn-primary">
                            Send Message
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Form & Map Column (lg-col-8) */}
      </div>
    </section>
  );
}

export default Contactus;
