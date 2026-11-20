import { useState } from "react";
import { FaSearch, FaHeart, FaRegHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const ProductCard = ({
  product,
  onAddToCart,
  toggleWishlist,
  wishlist = [], // ✅ SAFE DEFAULT
}) => {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  // ✅ Correct wishlist check
  const isWishlisted = wishlist.some(
    (item) => item._id === product._id
  );

  // ✅ Single wishlist handler
  const handleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product); // ✅ redirect after add
  };

  return (
    <div className="card border-0 shadow-sm h-100 product-card-hover">
      <div
        className="position-relative overflow-hidden"
        style={{ cursor: "pointer" }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* ❤️ Wishlist Button */}
        <button
          onClick={handleWishlist}
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            zIndex: 10,
            background: "#fff",
            border: "none",
            borderRadius: "50%",
            width: "35px",
            height: "35px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            cursor: "pointer",
          }}
        >
          {isWishlisted ? (
            <FaHeart color="#ff3f6c" size={18} />
          ) : (
            <FaRegHeart color="#333" size={18} />
          )}
        </button>

        {/* Product Image */}
        <img
          src={hovered ? product.hoverImage || product.image : product.image}
          alt={product.name}
          className="card-img-top"
          style={{
            height: "260px",
            objectFit: "contain",
            transition: "all 0.4s ease",
            transform: hovered ? "scale(1.05)" : "scale(1)",
          }}
          onClick={() => navigate(`/product/${product._id}`)}
        />

        {/* 🔍 Search Overlay */}
        {hovered && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "45px",
              height: "45px",
              background: "#fff",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              pointerEvents: "none",
            }}
          >
            <FaSearch />
          </div>
        )}

        {/* Badge */}
        {product.tags?.length > 0 && (
          <span className="badge bg-warning text-dark position-absolute top-0 start-0 m-2">
            {product.tags[0]}
          </span>
        )}
      </div>

      {/* Card Content */}
      <div
        className="card-body text-center"
        onClick={() => navigate(`/product/${product._id}`)}
        style={{ cursor: "pointer" }}
      >
        <h6 className="fw-semibold mb-1">{product.name}</h6>
        
        <p className="text-muted mb-1">₹{product.price}</p>
        {!product.inStock && (
          <span className="text-danger small">Out of stock</span>
        )}
      </div>

      {/* Add to Cart */}
      <button
        className="btn btn-dark btn-sm w-100"
        disabled={!product.inStock}
        onClick={(e) => {
          e.stopPropagation();
          onAddToCart(product, 1);
        }}
      >
        {product.inStock ? "Add to Cart" : "Out of Stock"}
      </button>

      
    </div>
  );
};

export default ProductCard;
