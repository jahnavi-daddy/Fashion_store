import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import CountdownTimer from "./CountdownTimer";

describe("CountdownTimer Component", () => {
  const renderTimer = () => render(<CountdownTimer />);

  test("TC_COUNT_001 - renders successfully", () => {
    const { container } = renderTimer();

    expect(container.firstChild).toBeInTheDocument();
  });

  test("TC_COUNT_002 - renders timer wrapper", () => {
    const { container } = renderTimer();

    expect(
      container.querySelector(".timer-wrapper")
    ).toBeInTheDocument();
  });

  test("TC_COUNT_003 - renders four timer boxes", () => {
    const { container } = renderTimer();

    const boxes = container.querySelectorAll(".time-box");

    expect(boxes).toHaveLength(4);
  });

  test("TC_COUNT_004 - each timer box has a number", () => {
    const { container } = renderTimer();

    const numbers = container.querySelectorAll(".time-box h2");

    expect(numbers).toHaveLength(4);

    numbers.forEach((number) => {
      expect(number).toBeInTheDocument();
      expect(number.textContent.trim()).not.toBe("");
    });
  });

  test("TC_COUNT_005 - each timer box has a label", () => {
    const { container } = renderTimer();

    const labels = container.querySelectorAll(".time-box p");

    expect(labels).toHaveLength(4);

    labels.forEach((label) => {
      expect(label).toBeInTheDocument();
      expect(label.textContent.trim()).not.toBe("");
    });
  });

  test("TC_COUNT_006 - every timer box contains h2 and p", () => {
    const { container } = renderTimer();

    const boxes = container.querySelectorAll(".time-box");

    boxes.forEach((box) => {
      expect(box.querySelector("h2")).toBeInTheDocument();
      expect(box.querySelector("p")).toBeInTheDocument();
    });
  });
});