import React, { useEffect, useState } from "react";
import "./HeroBanner.css";

import banner1 from "../../assets/images/banners/hero-banner1.png";
import banner2 from "../../assets/images/banners/hero-banner2.jpg";
import banner3 from "../../assets/images/banners/hero-banner3.jpg";

const banners = [
  {
    image: banner1,
    tag: "NEW SEASON",
    title: "BIG FASHION SALE",
    offer: "UP TO 70% OFF",
    size: "cover",
  },
  {
    image: banner2,
    tag: "TRENDING NOW",
    title: "SUMMER COLLECTION",
    offer: "UP TO 50% OFF",
    size: "cover", // smaller image
  },
  {
    image: banner3,
    tag: "LIMITED OFFER",
    title: "LATEST ARRIVALS",
    offer: "BUY 1 GET 1 FREE",
    size: "cover",
  },
];

const HeroBanner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(slider);
  }, []);

  return (
    <section
      className="hero-banner"
      style={{
        backgroundImage: `url(${banners[current].image})`,
        backgroundSize: banners[current].size,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <span className="hero-tag">
          {banners[current].tag}
        </span>

        <h1>
          {banners[current].title}
        </h1>

        <p>
          {banners[current].offer}
        </p>

        <button className="shop-btn">
          SHOP NOW
        </button>
      </div>

      <div className="slider-dots">
        {banners.map((_, index) => (
          <span
            key={index}
            className={current === index ? "active" : ""}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroBanner;