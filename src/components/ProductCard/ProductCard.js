import "./ProductCard.css";
import {
  FaHeart,
  FaStar,
  FaShoppingCart,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

const ProductCard = ({ product }) => {

  const navigate = useNavigate();

  const { addToCart } = useCart();

  const {
    toggleWishlist,
    isInWishlist,
  } = useWishlist();

  return (

    <div className="product-card">

      {/* Badge */}

      {product.badge && (
        <span
          className={`product-badge ${product.badge.toLowerCase()}`}
        >
          {product.badge}
        </span>
      )}

      {/* Wishlist */}

      <button
        className="wishlist-btn"
        onClick={() => toggleWishlist(product)}
      >
        <FaHeart
          color={
            isInWishlist(product.id)
              ? "#ff3f6c"
              : "#777"
          }
        />
      </button>

      {/* Product Image */}

      <div className="product-image">

        <img
          src={product.image}
          alt={product.title}
        />

      </div>

      {/* Product Details */}

      <div className="product-details">

        <p className="category">
          {product.category}
        </p>

        <h3>{product.title}</h3>

        {/* Rating */}

        <div className="rating">

          <FaStar className="star" />

          <span>{product.rating}</span>

          <small>
            ({product.reviews})
          </small>

        </div>

        {/* Price */}

        <div className="price">

          <span className="new-price">
            ₹{product.price}
          </span>

          <span className="old-price">
            ₹{product.oldPrice}
          </span>

        </div>

        {/* Buttons */}

        <div className="product-buttons">

          <button
            className="details-btn"
            onClick={() =>
              navigate(`/product/${product.id}`)
            }
          >
            View Details
          </button>

          <button
            className="cart-btn"
            onClick={() => addToCart(product)}
          >
            <FaShoppingCart />
            Add to Cart
          </button>

        </div>

      </div>

    </div>

  );
};

export default ProductCard;