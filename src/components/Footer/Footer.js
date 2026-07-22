import React from "react";
import { Link } from "react-router-dom";

import {
  FaTruck,
  FaUndoAlt,
  FaLock,
  FaTags,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

import "./Footer.css";

const Footer = () => {
  return (
    <>
      {/* ================= Features ================= */}

      <section className="footer-features">

        <div className="feature-box">
          <FaTruck className="feature-icon" />
          <div>
            <h4>FREE DELIVERY</h4>
            <p>On orders above ₹499</p>
          </div>
        </div>

        <div className="feature-box">
          <FaUndoAlt className="feature-icon" />
          <div>
            <h4>EASY RETURNS</h4>
            <p>Within 7 Days</p>
          </div>
        </div>

        <div className="feature-box">
          <FaLock className="feature-icon" />
          <div>
            <h4>SECURE PAYMENT</h4>
            <p>100% Protected</p>
          </div>
        </div>

        <div className="feature-box">
          <FaTags className="feature-icon" />
          <div>
            <h4>BEST PRICES</h4>
            <p>Guaranteed</p>
          </div>
        </div>

      </section>

      {/* ================= Footer ================= */}

      <footer className="footer">

        <div className="footer-container">

          {/* About */}

          <div className="footer-column">

            <h3>ABOUT US</h3>

            <Link to="/about">About Us</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/press">Press</Link>
            <Link to="/sitemap">Sitemap</Link>

          </div>

          {/* Customer */}

          <div className="footer-column">

            <h3>CUSTOMER SERVICE</h3>

            <Link to="/contact">Contact Us</Link>
            <Link to="/faqs">FAQs</Link>
            <Link to="/shipping-policy">Shipping Policy</Link>
            <Link to="/returns">Returns & Refunds</Link>
            <Link to="/track-order">Track Order</Link>

          </div>

          {/* Policies */}

          <div className="footer-column">

            <h3>POLICIES</h3>

            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/cookie-policy">Cookie Policy</Link>
            <Link to="/cancellation-policy">
              Cancellation Policy
            </Link>

          </div>

        </div>

        {/* Bottom */}

        <div className="footer-bottom">

          <div className="footer-social">

            <h4>FOLLOW US</h4>

            <div className="social-icons">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
              >
                <FaInstagram />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
              >
                <FaTwitter />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
              >
                <FaYoutube />
              </a>

            </div>

          </div>

          <div className="footer-payment">

            <h4>PAYMENT METHODS</h4>

            <div className="payment-methods">

              <span>VISA</span>
              <span>MasterCard</span>
              <span>UPI</span>
              <span>Paytm</span>

            </div>

          </div>

        </div>

        <div className="copyright">

          © {new Date().getFullYear()} Fashion Store. All Rights Reserved.

        </div>

      </footer>
    </>
  );
};

export default Footer;