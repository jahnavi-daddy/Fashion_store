import React from "react";
import { Link } from "react-router-dom";
import "./CategorySection.css";

import categories from "../../assets/data/categories";

const CategorySection = () => {
  return (
    <section className="categories-section">

      <div className="section-header">
        <h2>Top Categories</h2>

        <Link to="/categories">
          View All
        </Link>
      </div>

      <div className="categories-grid">

        {categories.map((category) => (
          <Link
            to={category.path}
            className="category-card"
            key={category.id}
          >
            <div className="category-image">
              <img
                src={category.image}
                alt={category.name}
              />
            </div>

            <h4>{category.name}</h4>

          </Link>
        ))}

      </div>

    </section>
  );
};

export default CategorySection;