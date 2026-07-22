// src/components/CountdownTimer/CountdownTimer.test.jsx

import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import CountdownTimer from "../../components/CountdownTimer/CountdownTimer";

describe("CountdownTimer Component", () => {
  test("TC_COUNT_001 - renders CountdownTimer successfully", () => {
    render(<CountdownTimer />);

    expect(document.body).toBeInTheDocument();
  });

  test("TC_COUNT_002 - renders all timer labels", () => {
    render(<CountdownTimer />);

    expect(screen.getByText(/DAYS/i)).toBeInTheDocument();
    expect(screen.getByText(/HRS/i)).toBeInTheDocument();
    expect(screen.getByText(/MINS/i)).toBeInTheDocument();
    expect(screen.getByText(/SECS/i)).toBeInTheDocument();
  });

  test("TC_COUNT_003 - renders four timer values", () => {
    render(<CountdownTimer />);

    const values = screen.getAllByRole("heading");

    expect(values).toHaveLength(4);
  });

  test("TC_COUNT_004 - renders four timer boxes", () => {
    const { container } = render(<CountdownTimer />);

    const boxes = container.querySelectorAll(".time-box");

    expect(boxes.length).toBe(4);
  });

  test("TC_COUNT_005 - timer wrapper exists", () => {
    const { container } = render(<CountdownTimer />);

    expect(
      container.querySelector(".timer-wrapper")
    ).toBeInTheDocument();
  });

  test("TC_COUNT_006 - timer values are numbers", () => {
    render(<CountdownTimer />);

    const values = screen.getAllByRole("heading");

    values.forEach((item) => {
      expect(item.textContent).toMatch(/^\d+$/);
    });
  });

  test("TC_COUNT_007 - component renders without crashing", () => {
    const { container } = render(<CountdownTimer />);

    expect(container.firstChild).toBeTruthy();
  });
});