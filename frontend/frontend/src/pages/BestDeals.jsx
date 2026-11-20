import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function BestDeals({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const apiUrl =
    process.env.REACT_APP_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchSaleProducts = async () => {
      try {
        const response = await axios.get(`${apiUrl}/product/`);

        const allProducts = Array.isArray(response.data)
          ? response.data
          : response.data.products || [];

        const saleProducts = allProducts.filter(
          (product) =>
            product.status !== "draft" &&
            product.salePrice != null &&
            Number(product.salePrice) > 0 &&
            Number(product.salePrice) < Number(product.price)
        );

        setProducts(saleProducts);
      } catch (error) {
        console.error("Error fetching sale products:", error);
        toast.error("Unable to load sale products");
      } finally {
        setLoading(false);
      }
    };

    fetchSaleProducts();
  }, [apiUrl]);

  const getDiscount = (price, salePrice) => {
    return Math.round(((price - salePrice) / price) * 100);
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <span className="badge bg-danger fs-6 mb-3">
          LIMITED TIME OFFERS
        </span>

        <h1 className="fw-bold">Best Deals</h1>

        <p className="text-muted">
          Grab your favourite shoes at amazing prices!
        </p>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-dark"></div>
          <p className="mt-3">Loading sale products...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-tag fs-1 text-muted"></i>
          <h3 className="mt-3">No Sale Products Available</h3>
          <p className="text-muted">
            Check back soon for exciting offers!
          </p>
          <Link to="/" className="btn btn-dark mt-2">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {products.map((product) => (
            <div className="col-12 col-sm-6 col-lg-4 col-xl-3"
              key={product._id}>
              <div className="card h-100 border-0 shadow-sm">
                <div className="position-relative">
                  <Link to={`/product/${product._id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="card-img-top"
                      style={{
                        height: "230px",
                        objectFit: "contain",
                        padding: "15px",
                      }}
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/400x300?text=ShoeStore";
                      }}
                    />
                  </Link>

                  <span className="badge bg-danger position-absolute top-0 start-0 m-3">
                    {getDiscount(product.price, product.salePrice)}% OFF
                  </span>
                </div>

                <div className="card-body d-flex flex-column">
                  <small className="text-muted">
                    {product.brand}
                  </small>

                  <h5 className="card-title mt-1">
                    {product.name}
                  </h5>

                  <div className="mb-3">
                    <span className="fw-bold text-danger fs-5">
                      ₹{product.salePrice}
                    </span>

                    <span className="text-muted text-decoration-line-through ms-2">
                      ₹{product.price}
                    </span>
                  </div>

                  <button
                    className="btn btn-dark mt-auto"
                    disabled={product.stock <= 0 || !product.inStock}
                    onClick={() => addToCart(product)}
                  >
                    {product.stock <= 0 || !product.inStock
                      ? "Out of Stock"
                      : "Add to Cart"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BestDeals;
