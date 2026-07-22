import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import FeaturedProducts from "./FeaturedProducts";

// Mock navigate
const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

// Mock ProductCard
jest.mock("../ProductCard/ProductCard", () => ({ product }) => (
  <div data-testid="product-card">
    {product.title}
  </div>
));

// Mock products
jest.mock("../../assets/data/featuredProducts", () => [
  {
    id: 1,
    title: "Men T-Shirt",
    price: 999,
    image: "test.jpg",
  },
  {
    id: 2,
    title: "Women Kurti",
    price: 1499,
    image: "test2.jpg",
  },
  {
    id: 3,
    title: "Shoes",
    price: 1999,
    image: "test3.jpg",
  },
]);

const renderFeaturedProducts = () =>
  render(
    <MemoryRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <FeaturedProducts />
    </MemoryRouter>
  );

describe("FeaturedProducts Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("TC_FEATURE_001 - renders Featured Products heading", () => {
    renderFeaturedProducts();

    expect(
      screen.getByText(/featured products/i)
    ).toBeInTheDocument();
  });

  test("TC_FEATURE_002 - renders View All button", () => {
    renderFeaturedProducts();

    expect(
      screen.getByRole("button", {
        name: /view all/i,
      })
    ).toBeInTheDocument();
  });

  test("TC_FEATURE_003 - renders all product cards", () => {
    renderFeaturedProducts();

    expect(
      screen.getAllByTestId("product-card")
    ).toHaveLength(3);
  });

  test("TC_FEATURE_004 - renders product titles", () => {
    renderFeaturedProducts();

    expect(
      screen.getByText("Men T-Shirt")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Women Kurti")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Shoes")
    ).toBeInTheDocument();
  });

  test("TC_FEATURE_005 - navigates when View All button is clicked", () => {
    renderFeaturedProducts();

    fireEvent.click(
      screen.getByRole("button", {
        name: /view all/i,
      })
    );

    expect(mockNavigate).toHaveBeenCalledWith(
      "/featured-products"
    );
  });
});