import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Wishlist from "./pages/Wishlist/Wishlist";
import Cart from "./pages/Cart/Cart";
import ProductDetails from "./pages/ProductDetails/ProductDetails";

// Footer Pages
import About from "./pages/FooterPages/About";
import Careers from "./pages/FooterPages/Careers";
import Blog from "./pages/FooterPages/Blog";
import Press from "./pages/FooterPages/Press";
import Sitemap from "./pages/FooterPages/Sitemap";

import Contact from "./pages/FooterPages/Contact";
import FAQs from "./pages/FooterPages/FAQs";
import ShippingPolicy from "./pages/FooterPages/ShippingPolicy";
import Returns from "./pages/FooterPages/Returns";
import TrackOrder from "./pages/FooterPages/TrackOrder";

import PrivacyPolicy from "./pages/FooterPages/PrivacyPolicy";
import Terms from "./pages/FooterPages/Terms";
import CookiePolicy from "./pages/FooterPages/CookiePolicy";
import CancellationPolicy from "./pages/FooterPages/CancellationPolicy";
import NotFound from "./pages/NotFound/NotFound";

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        {/* Main Pages */}

        <Route path="/" element={<Home />} />

        <Route path="/product/:id" element={<ProductDetails />} />

        <Route path="/wishlist" element={<Wishlist />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* About */}

        <Route path="/about" element={<About />} />

        <Route path="/careers" element={<Careers />} />

        <Route path="/blog" element={<Blog />} />

        <Route path="/press" element={<Press />} />

        <Route path="/sitemap" element={<Sitemap />} />

        {/* Customer */}

        <Route path="/contact" element={<Contact />} />

        <Route path="/faqs" element={<FAQs />} />

        <Route
          path="/shipping-policy"
          element={<ShippingPolicy />}
        />

        <Route path="/returns" element={<Returns />} />

        <Route
          path="/track-order"
          element={<TrackOrder />}
        />

        {/* Policies */}

        <Route
          path="/privacy-policy"
          element={<PrivacyPolicy />}
        />

        <Route
          path="/terms"
          element={<Terms />}
        />

        <Route
          path="/cookie-policy"
          element={<CookiePolicy />}
        />

        <Route
          path="/cancellation-policy"
          element={<CancellationPolicy />}
        />

      </Routes>

      <Footer />
    </>
  );
}

export default App;