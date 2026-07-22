import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import FlashSale from "./FlashSale";

// Mock navigate
const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

// Mock CountdownTimer
jest.mock("../CountdownTimer/CountdownTimer", () => () => (
  <div data-testid="countdown-timer">
    Countdown Timer
  </div>
));

// Mock ProductCard
jest.mock("../ProductCard/ProductCard", () => ({ product }) => (
  <div data-testid="product-card">
    {product.title}
  </div>
));

// Mock banner image
jest.mock("../../assets/images/flashsale/banner.png", () => "banner.png");

// Mock flash sale products
jest.mock("../../assets/data/flashSaleProducts", () => [
  {
    id: 1,
    title: "Wireless Earbuds",
    price: 1999,
    image: "earbuds.png",
  },
  {
    id: 2,
    title: "Cap",
    price: 499,
    image: "cap.png",
  },
]);

const renderFlashSale = () =>
  render(
    <MemoryRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <FlashSale />
    </MemoryRouter>
  );

describe("FlashSale Component", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  test("TC_FLASH_001 - renders FlashSale section", () => {
    const { container } = renderFlashSale();

    expect(
      container.querySelector(".flash-sale")
    ).toBeInTheDocument();
  });

  test("TC_FLASH_002 - renders Flash Sale heading", () => {
    renderFlashSale();

    const headings = screen.getAllByRole("heading");

    expect(headings.length).toBeGreaterThan(0);
  });

  test("TC_FLASH_003 - renders View All button", () => {
    renderFlashSale();

    expect(
      screen.getByRole("button", {
        name: /view all/i,
      })
    ).toBeInTheDocument();
  });

  test("TC_FLASH_004 - renders Shop Now button", () => {
    renderFlashSale();

    expect(
      screen.getByRole("button", {
        name: /shop now/i,
      })
    ).toBeInTheDocument();
  });

  test("TC_FLASH_005 - renders CountdownTimer", () => {
    renderFlashSale();

    expect(
      screen.getByTestId("countdown-timer")
    ).toBeInTheDocument();
  });

  test("TC_FLASH_006 - renders all products", () => {
    renderFlashSale();

    expect(
      screen.getAllByTestId("product-card")
    ).toHaveLength(2);
  });

  test("TC_FLASH_007 - renders product titles", () => {
    renderFlashSale();

    expect(
      screen.getByText("Wireless Earbuds")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Cap")
    ).toBeInTheDocument();
  });

  test("TC_FLASH_008 - View All button navigates", () => {
    renderFlashSale();

    fireEvent.click(
      screen.getByRole("button", {
        name: /view all/i,
      })
    );

    expect(mockNavigate).toHaveBeenCalledWith("/flash-sale");
  });

  test("TC_FLASH_009 - component renders successfully", () => {
    const { container } = renderFlashSale();

    expect(container).toBeInTheDocument();
  });
});