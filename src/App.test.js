// src/App.test.jsx

import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

describe("App Component", () => {

  test("TC_APP_001 - renders App successfully", () => {
    render(<App />);
    expect(document.body).toBeInTheDocument();
  });

  test("TC_APP_002 - renders Fashion Store logo", () => {
    render(<App />);

    expect(
      screen.getByAltText(/fashion store/i)
    ).toBeInTheDocument();
  });

  test("TC_APP_003 - renders Search Box", () => {
    render(<App />);

    expect(
      screen.getByPlaceholderText(/search/i)
    ).toBeInTheDocument();
  });

});