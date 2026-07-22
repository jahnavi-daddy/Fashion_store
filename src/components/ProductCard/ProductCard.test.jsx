import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import ProductCard from "./ProductCard";

const mockAddToCart = jest.fn();
const mockToggleWishlist = jest.fn();

jest.mock("../../context/CartContext", () => ({
  useCart: () => ({
    addToCart: mockAddToCart,
  }),
}));

jest.mock("../../context/WishlistContext", () => ({
  useWishlist: () => ({
    wishlist: [],
    toggleWishlist: mockToggleWishlist,
    isInWishlist: jest.fn(() => false),
  }),
}));

const mockProduct = {
  id: 1,
  title: "Women's Kurti",
  image: "/images/kurti.png",
  price: 999,
  oldPrice: 1499,
  rating: 4.5,
  reviews: 120,
  category: "Women",
};

const renderProduct = () =>
  render(
    <MemoryRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <ProductCard product={mockProduct} />
    </MemoryRouter>
  );

describe("ProductCard Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("TC_PRODUCT_001 - renders product title", () => {
    renderProduct();

    expect(
      screen.getByText("Women's Kurti")
    ).toBeInTheDocument();
  });

  test("TC_PRODUCT_002 - renders product image", () => {
    renderProduct();

    expect(
      screen.getByAltText("Women's Kurti")
    ).toBeInTheDocument();
  });

  test("TC_PRODUCT_003 - renders product price", () => {
    renderProduct();

    expect(screen.getByText(/999/i)).toBeInTheDocument();
    expect(screen.getByText(/1499/i)).toBeInTheDocument();
  });

  test("TC_PRODUCT_004 - renders product rating", () => {
    renderProduct();

    expect(screen.getByText("4.5")).toBeInTheDocument();
  });

  test("TC_PRODUCT_005 - renders category", () => {
    renderProduct();

    expect(screen.getByText("Women")).toBeInTheDocument();
  });

  test("TC_PRODUCT_006 - renders View Details button", () => {
    renderProduct();

    expect(
      screen.getByRole("button", {
        name: /view details/i,
      })
    ).toBeInTheDocument();
  });

  test("TC_PRODUCT_007 - renders Add to Cart button", () => {
    renderProduct();

    expect(
      screen.getByRole("button", {
        name: /add to cart/i,
      })
    ).toBeInTheDocument();
  });

  test("TC_PRODUCT_008 - calls addToCart when Add to Cart button is clicked", () => {
    renderProduct();

    fireEvent.click(
      screen.getByRole("button", {
        name: /add to cart/i,
      })
    );

    expect(mockAddToCart).toHaveBeenCalledTimes(1);
    expect(mockAddToCart).toHaveBeenCalledWith(mockProduct);
  });

  test("TC_PRODUCT_009 - calls toggleWishlist when wishlist button is clicked", () => {
    renderProduct();

    const buttons = screen.getAllByRole("button");

    fireEvent.click(buttons[0]);

    expect(mockToggleWishlist).toHaveBeenCalledTimes(1);
    expect(mockToggleWishlist).toHaveBeenCalledWith(mockProduct);
  });

  test("TC_PRODUCT_010 - renders wishlist button", () => {
    renderProduct();

    expect(screen.getAllByRole("button")[0]).toBeInTheDocument();
  });
});