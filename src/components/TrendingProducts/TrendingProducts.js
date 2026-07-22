import "./TrendingProducts.css";
import ProductCard from "../ProductCard/ProductCard";
import trendingProducts from "../../assets/data/trendingProducts";
import { useNavigate } from "react-router-dom";

const TrendingProducts = () => {
 const navigate = useNavigate();
return(

<section className="trending-products">

<div className="trending-header">

<h2>Trending Products</h2>

<button
    className="view-all-btn"
    onClick={() => navigate("/trending-products")}
>
    View All →
</button>

</div>

<div className="trending-grid">

{
trendingProducts.map((product)=>(
<ProductCard
key={product.id}
product={product}
/>
))
}

</div>

</section>

);

};

export default TrendingProducts;