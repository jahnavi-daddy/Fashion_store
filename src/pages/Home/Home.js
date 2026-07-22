import React from "react";

import HeroBanner from "../../components/HeroBanner/HeroBanner";
import CategorySection from "../../components/CategorySection/CategorySection";
import FeaturedProducts from "../../components/FeaturedProducts/FeaturedProducts";
import TrendingProducts from "../../components/TrendingProducts/TrendingProducts";
import FlashSale from "../../components/FlashSale/FlashSale";
import Newsletter from "../../components/Newsletter/Newsletter";

const Home = () => {
  return (
    <>
      <HeroBanner />
      <CategorySection />
      <FeaturedProducts />
      <TrendingProducts/>
      <FlashSale />
       <Newsletter />
    </>
  );
};

export default Home;