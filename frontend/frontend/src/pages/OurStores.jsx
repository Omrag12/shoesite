
import React from "react";

function OurStores() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Our Stores</h1>
        <p className="text-muted">
          Welcome to ShoeStore. Explore our footwear collections online.
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center p-5">
              <i className="bi bi-shop fs-1"></i>
              <h3 className="mt-3">ShoeStore Online</h3>
              <p className="text-muted">
                Shop men's, women's and kids' footwear from the comfort
                of your home.
              </p>

              <p className="mb-2">
                <strong>Email:</strong> shoestore@gmail.com
              </p>
              <p className="mb-4">
                <strong>Phone:</strong> +91 80045 67898
              </p>

              <a href="/" className="btn btn-dark">
                Explore Products
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OurStores;
