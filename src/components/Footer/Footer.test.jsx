import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import Footer from "./Footer";

const renderFooter = () =>
  render(
    <MemoryRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Footer />
    </MemoryRouter>
  );

describe("Footer Component", () => {
  test("TC_FOOTER_001 - renders footer", () => {
    renderFooter();

    expect(
      screen.getByRole("contentinfo")
    ).toBeInTheDocument();
  });

  test("TC_FOOTER_002 - renders About Us heading", () => {
    renderFooter();

    expect(
      screen.getAllByText(/about us/i)[0]
    ).toBeInTheDocument();
  });

  test("TC_FOOTER_003 - renders Customer Service heading", () => {
    renderFooter();

    expect(
      screen.getByText(/customer service/i)
    ).toBeInTheDocument();
  });

  test("TC_FOOTER_004 - renders feature section", () => {
    renderFooter();

    expect(
      screen.getByText(/free delivery/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/easy returns/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/secure payment/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/best prices/i)
    ).toBeInTheDocument();
  });

  test("TC_FOOTER_005 - renders footer bottom text", () => {
    renderFooter();

    // Change this according to your Footer.js

    expect(
      screen.getByText(/all rights reserved/i)
    ).toBeInTheDocument();

    // If your Footer.js does not contain "All Rights Reserved",
    // replace the above line with the exact text that appears.
  });
});