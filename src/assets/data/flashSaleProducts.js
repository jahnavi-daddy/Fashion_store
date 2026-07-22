import jacket from "../images/flashsale/jacket.png";
import perfume from "../images/flashsale/perfume.png";
import heels from "../images/flashsale/heels.png";
import wallet from "../images/flashsale/wallet.png";
import cap from "../images/flashsale/cap.png";
import earbuds from "../images/flashsale/earbuds.jpg";

const flashSaleProducts = [
  {
    id: 1,
    title: "Leather Jacket",
    category: "Men",
    image: jacket,
    price: 2799,
    oldPrice: 3999,
    rating: 4.9,
    reviews: 342,
    badge: "SALE",
  },
  {
    id: 2,
    title: "Luxury Perfume",
    category: "Beauty",
    image: perfume,
    price: 1199,
    oldPrice: 1999,
    rating: 4.8,
    reviews: 210,
    badge: "SALE",
  },
  {
    id: 3,
    title: "High Heel Sandals",
    category: "Women",
    image: heels,
    price: 1699,
    oldPrice: 2599,
    rating: 4.7,
    reviews: 185,
    badge: "SALE",
  },
  {
    id: 4,
    title: "Premium Leather Wallet",
    category: "Accessories",
    image: wallet,
    price: 799,
    oldPrice: 1499,
    rating: 4.9,
    reviews: 276,
    badge: "SALE",
  },
  {
    id: 5,
    title: "Sports Baseball Cap",
    category: "Accessories",
    image: cap,
    price: 599,
    oldPrice: 999,
    rating: 4.6,
    reviews: 163,
    badge: "SALE",
  },
  {
    id: 6,
    title: "Wireless Earbuds",
    category: "Electronics",
    image: earbuds,
    price: 1899,
    oldPrice: 2999,
    rating: 4.8,
    reviews: 391,
    badge: "SALE",
  },
];

export default flashSaleProducts;