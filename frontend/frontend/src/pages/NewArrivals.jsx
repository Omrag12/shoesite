
import React from "react";
import { Link } from "react-router-dom";

function NewArrivals() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">New Arrivals</h1>
        <p className="text-muted">
          Discover the latest styles at ShoeStore.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100 text-center shadow-sm">
            <div className="card-body py-5">
              <i className="bi bi-person-standing fs-1"></i>
              <h4 className="mt-3">Men's Collection</h4>
              <p className="text-muted">
                Explore the latest men's footwear.
              </p>
              <Link to="/products/men" className="btn btn-dark">
                Shop Men
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 text-center shadow-sm">
            <div className="card-body py-5">
              <i className="bi bi-person-standing-dress fs-1"></i>
              <h4 className="mt-3">Women's Collection</h4>
              <p className="text-muted">
                Find your favourite new styles.
              </p>
              <Link to="/products/women" className="btn btn-dark">
                Shop Women
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 text-center shadow-sm">
            <div className="card-body py-5">
              <i className="bi bi-stars fs-1"></i>
              <h4 className="mt-3">Kids' Collection</h4>
              <p className="text-muted">
                Check out comfortable footwear for kids.
              </p>
              <Link to="/products/kids" className="btn btn-dark">
                Shop Kids
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewArrivals;
