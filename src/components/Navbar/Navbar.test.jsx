import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";

import Navbar from "./Navbar";
import { CartProvider } from "../../context/CartContext";
import { WishlistProvider } from "../../context/WishlistContext";

const renderNavbar = () => {
  return render(
    <MemoryRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <CartProvider>
        <WishlistProvider>
          <Navbar />
        </WishlistProvider>
      </CartProvider>
    </MemoryRouter>
  );
};

describe("Navbar Component", () => {
  test("TC_NAV_001 - renders Navbar successfully", () => {
    renderNavbar();

    expect(screen.getByRole("banner")).toBeInTheDocument();
  });

  test("TC_NAV_002 - displays Categories link", () => {
    renderNavbar();

    expect(
      screen.getAllByText(/categories/i).length
    ).toBeGreaterThan(0);
  });

  test("TC_NAV_003 - displays Login link", () => {
    renderNavbar();

    expect(
      screen.getAllByText(/login/i).length
    ).toBeGreaterThan(0);
  });

  test("TC_NAV_004 - displays Wishlist link", () => {
    renderNavbar();

    expect(
      screen.getAllByText(/wishlist/i).length
    ).toBeGreaterThan(0);
  });

  test("TC_NAV_005 - displays Cart link", () => {
    renderNavbar();

    expect(
      screen.getAllByText(/cart/i).length
    ).toBeGreaterThan(0);
  });

  test("TC_NAV_006 - displays Search box", () => {
    renderNavbar();

    expect(
      screen.getByPlaceholderText(/search/i)
    ).toBeInTheDocument();
  });

  test("TC_NAV_007 - displays Fashion Store logo", () => {
    renderNavbar();

    expect(
      screen.getByAltText(/fashion store/i)
    ).toBeInTheDocument();
  });
});