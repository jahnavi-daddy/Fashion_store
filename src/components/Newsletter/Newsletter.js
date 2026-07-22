import { useState } from "react";
import "./Newsletter.css";
import { FaEnvelope } from "react-icons/fa";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.trim() === "") {
      setError("Please enter your email.");
      setMessage("");
      return;
    }

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      setMessage("");
      return;
    }

    setMessage("🎉 Successfully subscribed!");
    setError("");
    setEmail("");
  };

  return (
    <section className="newsletter">

      <div className="newsletter-left">

        <div className="newsletter-icon">
          <FaEnvelope />
        </div>

        <div>

          <h2>Stay Updated!</h2>

          <p>
            Subscribe to receive latest fashion updates and
            exclusive offers.
          </p>

        </div>

      </div>

      <form
        className="newsletter-form"
        onSubmit={handleSubscribe}
      >

        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">
          Subscribe
        </button>

      </form>

      {error && (
        <p className="error-msg">
          {error}
        </p>
      )}

      {message && (
        <p className="success-msg">
          {message}
        </p>
      )}

    </section>
  );
};

export default Newsletter;