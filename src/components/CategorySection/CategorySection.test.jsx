// src/components/CategorySection/CategorySection.test.jsx

import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { BrowserRouter } from "react-router-dom";
import CategorySection from "./CategorySection";

// Helper function
const renderCategorySection = () => {
  return render(
    <BrowserRouter>
      <CategorySection />
    </BrowserRouter>
  );
};

describe("CategorySection Component", () => {
  test("TC_CAT_001 - renders CategorySection successfully", () => {
    renderCategorySection();

    expect(document.body).toBeInTheDocument();
  });

  test("TC_CAT_002 - displays at least one heading", () => {
    renderCategorySection();

    const headings = screen.getAllByRole("heading");
    expect(headings.length).toBeGreaterThan(0);
  });

  test("TC_CAT_003 - displays images", () => {
    renderCategorySection();

    const images = screen.getAllByRole("img");
    expect(images.length).toBeGreaterThan(0);
  });

  test("TC_CAT_004 - displays links", () => {
    renderCategorySection();

    const links = screen.getAllByRole("link");
    expect(links.length).toBeGreaterThan(0);
  });

  test("TC_CAT_005 - component renders without crashing", () => {
    const { container } = renderCategorySection();

    expect(container).toBeInTheDocument();
  });

  test("TC_CAT_006 - section exists", () => {
    const { container } = renderCategorySection();

    expect(container.firstChild).toBeTruthy();
  });
});