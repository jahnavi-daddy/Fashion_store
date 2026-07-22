import "./Wishlist.css";
import ProductCard from "../../components/ProductCard/ProductCard";
import { useWishlist } from "../../context/WishlistContext";

const Wishlist = () => {
    const { wishlist } = useWishlist();
    return (
        <section className="wishlist-page">
            <h2>My Wishlist</h2>
            {
                wishlist.length === 0 ?
                (
                    <p>Your wishlist is empty.</p>
                )
                :
                (
                    <div className="wishlist-grid">
                        {
                            wishlist.map(product => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))
                        }
                    </div>
                )}
        </section>
    );
};
export default Wishlist;