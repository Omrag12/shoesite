
import { useState, useEffect, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { Offcanvas, Button } from "react-bootstrap";
import { FaHeart, FaRegHeart, FaEye } from "react-icons/fa";

/* ================= PRODUCT CARD ================= */

const ProductCard = ({
  product,
  addToCart,
  wishlist = [],
  toggleWishlist
}) => {
  const [hover, setHover] = useState(false);
  const navigate = useNavigate();

  const isWishlisted = wishlist.some(
    (item) => item._id === product._id
  );

  const truncateString = (str = "", maxLength = 20) => {
    return str.length > maxLength
      ? str.substring(0, maxLength) + "..."
      : str;
  };

  return (
    <div className="card border-0 shadow-sm h-100 product-card">

      <div
        className="position-relative p-3"
        style={{ cursor: "pointer" }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onClick={() => navigate(`/product/${product._id}`)}
      >

        <button
          className="btn position-absolute top-0 end-0 m-2 bg-white"
          style={{ zIndex: 10 }}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
        >
          {isWishlisted
            ? <FaHeart color="#ff3f6c" size={18} />
            : <FaRegHeart size={18} />
          }
        </button>

        {hover && (
          <div
            className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
            style={{
              background: "rgba(0,0,0,0.15)",
              borderRadius: "8px",
              zIndex: 5
            }}
          >
            <div className="bg-white rounded-circle p-3 shadow-sm">
              <FaEye size={22} />
            </div>
          </div>
        )}

        <img
          src={
            hover && product.images?.[1]
              ? product.images[1]
              : product.image
          }
          alt={product.name}
          className="img-fluid"
          style={{
            height: "220px",
            width: "100%",
            objectFit: "contain",
            transition: "0.3s"
          }}
        />
      </div>

      <div className="card-body text-center">
        <h6 className="fw-semibold mb-1">
          {truncateString(product.name, 20)}
        </h6>

        <p className="text-muted small mb-1">
          {product.brand}
        </p>

        <h6 className="fw-bold">
          ₹{product.price}
        </h6>

        <button
          className="btn btn-dark btn-sm w-100 mt-2"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

/* ================= SKELETON ================= */

const ProductSkeleton = () => (
  <div className="card border-0 shadow-sm p-3">
    <div
      className="bg-secondary bg-opacity-25 mb-3"
      style={{ height: "220px" }}
    />
    <div
      className="bg-secondary bg-opacity-25 mb-2"
      style={{ height: "15px" }}
    />
    <div
      className="bg-secondary bg-opacity-25 mb-2"
      style={{ height: "15px", width: "60%" }}
    />
    <div
      className="bg-secondary bg-opacity-25"
      style={{ height: "25px" }}
    />
  </div>
);

/* ================= COMMON CATEGORY PAGE ================= */

const CategoryShoes = ({
  category,
  title,
  banner,
  addToCart,
  wishlist,
  toggleWishlist
}) => {
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showFilter, setShowFilter] = useState(false);

  // FILTER STATES
  const [brand, setBrand] = useState("");
  const [size, setSize] = useState("");
  const [inStock, setInStock] = useState(false);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [sortBy, setSortBy] = useState("");

  // PAGINATION
  const [page, setPage] = useState(1);
  const pageSize = 6;

  /* FETCH PRODUCTS FROM DATABASE */

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const apiUrl =
          process.env.REACT_APP_API_URL ||
          "http://localhost:5000";

        const res = await axios.get(
          `${apiUrl}/product/getProductByCategory/${category}`
        );

        if (isMounted) {
          setProducts(Array.isArray(res.data) ? res.data : []);
        }
      } catch (err) {
        console.error("Product fetching error:", err);

        if (isMounted) {
          setError("Unable to load products. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, [category]);

  /* READ BRAND FROM URL */

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setBrand(params.get("brand") || "");
  }, [location.search]);

  /* DYNAMIC BRANDS FROM DATABASE */

  const availableBrands = useMemo(() => {
    return [
      ...new Set(
        products
          .map((p) => p.brand)
          .filter(Boolean)
      )
    ].sort((a, b) => a.localeCompare(b));
  }, [products]);

  /* DYNAMIC SIZES FROM DATABASE */

  const availableSizes = useMemo(() => {
    const allSizes = products.flatMap((p) => {
      if (Array.isArray(p.size)) return p.size;
      if (p.size !== undefined && p.size !== null) return [p.size];
      return [];
    });

    return [...new Set(allSizes.map(String))].sort(
      (a, b) => Number(a) - Number(b)
    );
  }, [products]);

  /* FILTER AND SORT */

  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      const productSizes = Array.isArray(p.size)
        ? p.size.map(String)
        : p.size !== undefined && p.size !== null
          ? [String(p.size)]
          : [];

      const stockValue = p.inStock ?? p.instock ?? false;

      return (
        (!brand || p.brand === brand) &&
        (!size || productSizes.includes(String(size))) &&
        (!inStock || stockValue === true) &&
        Number(p.price) <= maxPrice
      );
    });

    if (sortBy === "price-asc") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (sortBy === "price-desc") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    }

    return result;
  }, [products, brand, size, inStock, maxPrice, sortBy]);

  /* RESET PAGINATION WHEN FILTER CHANGES */

  useEffect(() => {
    setPage(1);
  }, [brand, size, inStock, maxPrice, sortBy, category]);

  /* PAGINATION */

  const totalPages = Math.ceil(
    filteredProducts.length / pageSize
  );

  const currentPage = Math.min(
    page,
    Math.max(totalPages, 1)
  );

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const resetFilters = () => {
    setBrand("");
    setSize("");
    setInStock(false);
    setMaxPrice(10000);
    setSortBy("");
    setPage(1);
  };

  /* ================= COMMON FILTER UI ================= */

  const FilterUI = () => (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="fw-bold mb-0">Filter By</h5>
        <button
          className="btn btn-sm btn-link text-danger text-decoration-none"
          onClick={resetFilters}
        >
          Clear All
        </button>
      </div>

      {/* PRICE */}

      <p className="fw-semibold mb-1">Price</p>

      <input
        type="range"
        className="form-range mb-2"
        min="0"
        max="10000"
        step="500"
        value={maxPrice}
        onChange={(e) => setMaxPrice(Number(e.target.value))}
      />

      <p className="small text-muted mb-4">
        Up to ₹{maxPrice}
      </p>

      {/* AVAILABILITY */}

      <p className="fw-semibold">Availability</p>

      <div className="form-check mb-4">
        <input
          className="form-check-input"
          type="checkbox"
          id={`stock-${category}`}
          checked={inStock}
          onChange={(e) => setInStock(e.target.checked)}
        />

        <label
          className="form-check-label"
          htmlFor={`stock-${category}`}
        >
          In Stock Only
        </label>
      </div>

      {/* BRAND */}

      <p className="fw-semibold">Brand</p>

      <div className="mb-4">
        {availableBrands.length > 0 ? (
          availableBrands.map((b) => (
            <div className="form-check" key={b}>
              <input
                className="form-check-input"
                type="checkbox"
                id={`brand-${category}-${b}`}
                checked={brand === b}
                onChange={() =>
                  setBrand(brand === b ? "" : b)
                }
              />

              <label
                className="form-check-label"
                htmlFor={`brand-${category}-${b}`}
              >
                {b}
              </label>
            </div>
          ))
        ) : (
          <small className="text-muted">No brands available</small>
        )}
      </div>

      {/* SIZE */}

      <p className="fw-semibold">Size</p>

      <div className="d-flex flex-wrap gap-2 mb-4">
        {availableSizes.length > 0 ? (
          availableSizes.map((s) => (
            <button
              key={s}
              className={`btn btn-sm ${
                size === s
                  ? "btn-dark"
                  : "btn-outline-dark"
              }`}
              onClick={() =>
                setSize(size === s ? "" : s)
              }
            >
              {s}
            </button>
          ))
        ) : (
          <small className="text-muted">No sizes available</small>
        )}
      </div>

      {/* SORT */}

      <p className="fw-semibold">Sort By</p>

      <select
        className="form-select mb-4"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="">Relevance</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>

      <button
        className="btn btn-outline-danger w-100"
        onClick={resetFilters}
      >
        Reset Filters
      </button>
    </>
  );

  /* ================= PAGINATION UI ================= */

  const Pagination = () => {
    if (totalPages <= 1) return null;

    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, start + 4);
    const pages = Array.from(
      { length: end - start + 1 },
      (_, i) => start + i
    );

    return (
      <div className="d-flex justify-content-center align-items-center flex-wrap gap-2 mt-5">

        <button
          className="btn btn-outline-dark btn-sm"
          disabled={currentPage === 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        >
          Previous
        </button>

        {pages.map((p) => (
          <button
            key={p}
            className={`btn btn-sm ${
              currentPage === p
                ? "btn-dark"
                : "btn-outline-dark"
            }`}
            onClick={() => setPage(p)}
          >
            {p}
          </button>
        ))}

        <button
          className="btn btn-outline-dark btn-sm"
          disabled={currentPage === totalPages}
          onClick={() =>
            setPage((p) => Math.min(totalPages, p + 1))
          }
        >
          Next
        </button>

      </div>
    );
  };

  /* ================= PAGE DESIGN ================= */

  return (
    <>
      {/* BANNER */}

      <div className="container-fluid bg-white py-5 mt-5 border-bottom position-relative overflow-hidden">
        <div className="container text-center">
          <h1 className="fw-bold">{title}</h1>

          <p className="text-muted">
            <Link
              to="/"
              className="text-decoration-none text-muted"
            >
              Home
            </Link>
            {" / "}
            <span style={{ color: "#ff7a00" }}>
              {title}
            </span>
          </p>
        </div>

        {banner && (
          <img
            src={banner}
            alt={`${title} banner`}
            className="position-absolute d-none d-lg-block"
            style={{
              right: "5%",
              bottom: "0",
              maxWidth: "250px",
              maxHeight: "200px",
              objectFit: "contain"
            }}
          />
        )}
      </div>

      {/* PRODUCTS SECTION */}

      <div className="container my-5">
        <div className="row">

          {/* DESKTOP FILTER */}

          <div className="col-md-3 d-none d-md-block">
            <div
              className="bg-white border rounded p-4 sticky-top"
              style={{ top: "100px", zIndex: 1 }}
            >
              <FilterUI />
            </div>
          </div>

          {/* MOBILE FILTER BUTTON */}

          <div className="d-md-none mb-3">
            <Button
              variant="dark"
              className="w-100"
              onClick={() => setShowFilter(true)}
            >
              Filters & Sorting
            </Button>
          </div>

          {/* PRODUCTS */}

          <div className="col-md-9">

            <div className="d-flex justify-content-between align-items-center mb-4">
              <p className="text-muted mb-0">
                Showing {loading ? 0 : filteredProducts.length} products
              </p>
            </div>

            <div className="row g-4">

              {loading ? (
                [...Array(6)].map((_, i) => (
                  <div className="col-6 col-lg-4" key={i}>
                    <ProductSkeleton />
                  </div>
                ))
              ) : error ? (
                <div className="col-12 text-center py-5">
                  <p className="text-danger">{error}</p>
                  <button
                    className="btn btn-dark"
                    onClick={() => window.location.reload()}
                  >
                    Try Again
                  </button>
                </div>
              ) : paginatedProducts.length > 0 ? (
                paginatedProducts.map((p) => (
                  <div className="col-6 col-lg-4" key={p._id}>
                    <ProductCard
                      product={p}
                      addToCart={addToCart}
                      wishlist={wishlist}
                      toggleWishlist={toggleWishlist}
                    />
                  </div>
                ))
              ) : (
                <div className="col-12 text-center py-5">
                  <h5>No products found matching your filters.</h5>
                  <button
                    className="btn btn-link text-dark"
                    onClick={resetFilters}
                  >
                    Clear All Filters
                  </button>
                </div>
              )}

            </div>

            {!loading && !error && <Pagination />}

          </div>
        </div>
      </div>

      {/* MOBILE OFFCANVAS */}

      <Offcanvas
        show={showFilter}
        onHide={() => setShowFilter(false)}
        placement="start"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title className="fw-bold">
            Filters & Sorting
          </Offcanvas.Title>
        </Offcanvas.Header>

        <Offcanvas.Body>
          <FilterUI />
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default CategoryShoes;
