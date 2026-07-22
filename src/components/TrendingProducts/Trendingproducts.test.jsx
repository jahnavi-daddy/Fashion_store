import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import TrendingProducts from "./TrendingProducts";

// Mock ProductCard
jest.mock("../ProductCard/ProductCard", () => ({ product }) => (
  <div data-testid="product-card">
    {product.title}
  </div>
));

// Mock product data
jest.mock("../../assets/data/trendingProducts", () => [
  {
    id: 1,
    title: "Men's T-Shirt",
    price: 799,
    image: "image1.jpg",
  },
  {
    id: 2,
    title: "Women's Kurti",
    price: 999,
    image: "image2.jpg",
  },
]);

const renderTrendingProducts = () =>
  render(
    <MemoryRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <TrendingProducts />
    </MemoryRouter>
  );

describe("TrendingProducts Component", () => {
  test("TC_TREND_001 - renders Trending Products heading", () => {
    renderTrendingProducts();

    expect(
      screen.getByText(/Trending Products/i)
    ).toBeInTheDocument();
  });

  test("TC_TREND_002 - renders View All button", () => {
    renderTrendingProducts();

    expect(
      screen.getByRole("button", {
        name: /View All/i,
      })
    ).toBeInTheDocument();
  });

  test("TC_TREND_003 - renders all trending products", () => {
    renderTrendingProducts();

    const cards = screen.getAllByTestId("product-card");

    expect(cards).toHaveLength(2);
  });

  test("TC_TREND_004 - renders correct product titles", () => {
    renderTrendingProducts();

    expect(
      screen.getByText("Men's T-Shirt")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Women's Kurti")
    ).toBeInTheDocument();
  });

  test("TC_TREND_005 - renders component successfully", () => {
    const { container } = renderTrendingProducts();

    expect(container).toBeInTheDocument();
  });
});