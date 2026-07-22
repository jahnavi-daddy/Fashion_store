// src/components/CategorySection/CategorySection.test.jsx

import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { BrowserRouter } from "react-router-dom";
import CategorySection from "./CategorySection";

const renderCategorySection = () => {
  return render(
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <CategorySection />
    </BrowserRouter>
  );
};

describe("CategorySection Component", () => {
  test("TC_CAT_001 - renders CategorySection successfully", () => {
    renderCategorySection();

    expect(document.body).toBeInTheDocument();
  });

  test("TC_CAT_002 - displays headings", () => {
    renderCategorySection();

    expect(screen.getAllByRole("heading").length).toBeGreaterThan(0);
  });

  test("TC_CAT_003 - displays images", () => {
    renderCategorySection();

    expect(screen.getAllByRole("img").length).toBeGreaterThan(0);
  });

  test("TC_CAT_004 - displays links", () => {
    renderCategorySection();

    expect(screen.getAllByRole("link").length).toBeGreaterThan(0);
  });

  test("TC_CAT_005 - renders section", () => {
    const { container } = renderCategorySection();

    expect(container.firstChild).toBeInTheDocument();
  });

  test("TC_CAT_006 - renders without crashing", () => {
    const { container } = renderCategorySection();

    expect(container).toBeTruthy();
  });
});