import { Routes, Route } from "react-router-dom";

// Pages
import Home from "../pages/Home/Home";
import Products from "../pages/Products/Products";
import ProductDetails from "../pages/ProductDetails/ProductDetails";
import Cart from "../pages/Cart/Cart";
import Wishlist from "../pages/Wishlist/Wishlist";
import Checkout from "../pages/Checkout/Checkout";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Profile from "../pages/Profile/Profile";
import Contact from "../pages/Contact/Contact";
import CustomerCare from "../pages/CustomerCare/CustomerCare";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Products */}
      <Route path="/products" element={<Products />} />

      {/* Product Details */}
      <Route path="/product/:id" element={<ProductDetails />} />

      {/* Cart */}
      <Route path="/cart" element={<Cart />} />

      {/* Wishlist */}
      <Route path="/wishlist" element={<Wishlist />} />

      {/* Checkout */}
      <Route path="/checkout" element={<Checkout />} />

      {/* Login */}
      <Route path="/login" element={<Login />} />

      {/* Register */}
      <Route path="/register" element={<Register />} />

      {/* Profile */}
      <Route path="/profile" element={<Profile />} />

      {/* Contact */}
      <Route path="/contact" element={<Contact />} />

      {/* Customer Care */}
      <Route path="/customer-care" element={<CustomerCare />} />

      {/* 404 Page */}
      <Route
        path="*"
        element={
          <div
            style={{
              textAlign: "center",
              padding: "80px",
            }}
          >
            <h1>404</h1>
            <h3>Page Not Found</h3>
          </div>
        }
      />
    </Routes>
  );
};

export default AppRoutes;