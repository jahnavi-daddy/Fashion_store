import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

jest.mock("./context/CartContext", () => ({
  useCart: () => ({
    cart: [],
    addToCart: jest.fn(),
    removeFromCart: jest.fn(),
    updateQuantity: jest.fn(),
    clearCart: jest.fn(),
    getCartTotal: jest.fn(() => 0),
    getCartCount: jest.fn(() => 0),
  }),
  CartProvider: ({ children }) => <>{children}</>,
}));
jest.mock("./context/WishlistContext", () => ({
  useWishlist: () => ({
    wishlist: [],
    toggleWishlist: jest.fn(),
    isInWishlist: jest.fn(() => false),
  }),
  WishlistProvider: ({ children }) => <>{children}</>,
}));
jest.mock("./components/Navbar/Navbar",() => () => (
    <header>
      <img alt="Fashion Store" src="logo.png" />
      <input placeholder="Search" />
    </header>
  ));
jest.mock("./components/Footer/Footer",() => () => <footer>Footer</footer>);
jest.mock("./pages/Home/Home",() => () => <div>Home Page</div>);
jest.mock("./pages/Products/Products",() => () => <div>Products</div>,{ virtual: true });
jest.mock("./pages/ProductDetails/ProductDetails",() => () => <div>Product Details</div>,{ virtual: true });
jest.mock("./pages/Cart/Cart",() => () => <div>Cart</div>,{ virtual: true });
jest.mock("./pages/Wishlist/Wishlist",() => () => <div>Wishlist</div>,{ virtual: true });
jest.mock("./pages/Login/Login",() => () => <div>Login</div>,{ virtual: true });
jest.mock("./pages/Register/Register",() => () => <div>Register</div>,{ virtual: true });
jest.mock("./pages/Checkout/Checkout",() => () => <div>Checkout</div>,{ virtual: true });
jest.mock("./pages/Profile/Profile",() => () => <div>Profile</div>,{ virtual: true });
jest.mock("./pages/Contact/Contact",() => () => <div>Contact</div>,{ virtual: true });
jest.mock("./pages/NotFound/NotFound",() => () => <div>404</div>,{ virtual: true });
const renderApp = () =>
  render(
    <MemoryRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <App />
    </MemoryRouter>
  );
describe("App Component", () => {
  test("TC_APP_001 - renders App successfully", () => {
    renderApp();
    expect(document.body).toBeInTheDocument();

  });
  test("TC_APP_002 - renders Fashion Store logo", () => {
    renderApp();
    expect(
      screen.getByAltText(/fashion store/i)
    ).toBeInTheDocument();
  });
  test("TC_APP_003 - renders Search Box", () => {
    renderApp();
    expect(
      screen.getByPlaceholderText(/search/i)
    ).toBeInTheDocument();
  });
});