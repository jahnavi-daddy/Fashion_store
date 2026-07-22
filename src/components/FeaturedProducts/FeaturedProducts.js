import "./FeaturedProducts.css";
import ProductCard from "../ProductCard/ProductCard";
import featuredProducts from "../../assets/data/featuredProducts";
import { useNavigate } from "react-router-dom";

const FeaturedProducts = () => {

  const navigate = useNavigate();

  return (
    <section className="featured-products">

      <div className="featured-header">

        <h2>Featured Products</h2>

        <button
          className="view-all-btn"
          onClick={() => navigate("/featured-products")}
        >
          View All →
        </button>

      </div>

      <div className="featured-grid">

        {featuredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </section>
  );
};

export default FeaturedProducts;