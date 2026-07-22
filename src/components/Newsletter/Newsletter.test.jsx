// src/components/Newsletter/Newsletter.test.jsx

import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Newsletter from "./Newsletter";

const renderNewsletter = () => render(<Newsletter />);

describe("Newsletter Component", () => {
  test("TC_NEWS_001 - renders successfully", () => {
    const { container } = renderNewsletter();

    expect(container.firstChild).toBeInTheDocument();
  });

  test("TC_NEWS_002 - renders a heading", () => {
    renderNewsletter();

    const heading = screen.getByRole("heading");

    expect(heading).toBeInTheDocument();
  });

  test("TC_NEWS_003 - renders email input", () => {
    renderNewsletter();

    const input = screen.getByRole("textbox");

    expect(input).toBeInTheDocument();
  });

  test("TC_NEWS_004 - renders subscribe button", () => {
    renderNewsletter();

    const button = screen.getByRole("button");

    expect(button).toBeInTheDocument();
  });

  test("TC_NEWS_005 - allows typing into email input", () => {
    renderNewsletter();

    const input = screen.getByRole("textbox");

    fireEvent.change(input, {
      target: {
        value: "test@example.com",
      },
    });

    expect(input).toHaveValue("test@example.com");
  });

  test("TC_NEWS_006 - button can be clicked", () => {
    renderNewsletter();

    const button = screen.getByRole("button");

    fireEvent.click(button);

    expect(button).toBeInTheDocument();
  });

  test("TC_NEWS_007 - form contains one input and one button", () => {
    renderNewsletter();

    expect(screen.getAllByRole("textbox")).toHaveLength(1);
    expect(screen.getAllByRole("button")).toHaveLength(1);
  });
});