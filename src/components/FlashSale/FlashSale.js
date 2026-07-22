import "./FlashSale.css";
import flashBanner from "../../assets/images/flashsale/banner.png";
import flashSaleProducts from "../../assets/data/flashSaleProducts";
import CountdownTimer from "../CountdownTimer/CountdownTimer";
import ProductCard from "../ProductCard/ProductCard";
import { useNavigate } from "react-router-dom";

const FlashSale = () => {
  const navigate = useNavigate();

  return (
    <section className="flash-sale">

      {/* Header */}
      <div className="flash-header">

        <div>
          <h2>Flash Sale</h2>
          <p>Limited time offers on top products</p>
        </div>

        <button
          className="view-all-btn"
          onClick={() => navigate("/flash-sale")}
        >
          View All →
        </button>

      </div>

      {/* Banner */}
      <div className="flash-banner">

        <div className="flash-left">

          <h5>⚡ FLASH SALE</h5>

          <h2>UP TO</h2>

          <h1>50% OFF</h1>

          <button onClick={() => navigate("/flash-sale")}>
            SHOP NOW
          </button>

        </div>

        <div className="flash-center">

          <p>Offer ends in :</p>

          <CountdownTimer />

        </div>

        <div className="flash-right">

          <img src={flashBanner} alt="Flash Sale Banner" />

          <div className="discount-circle">

            <h2>50%</h2>

            <span>OFF</span>

          </div>

        </div>

      </div>

      {/* Products */}
      <div className="flash-products">

        {flashSaleProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </section>
  );
};

export default FlashSale;