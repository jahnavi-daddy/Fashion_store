import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import HeroBanner from "./HeroBanner";

describe("HeroBanner Component", () => {
  test("TC_HERO_001 - renders HeroBanner successfully", () => {
    render(<HeroBanner />);
  });

  test("TC_HERO_002 - component mounts without crashing", () => {
    const { container } = render(<HeroBanner />);
    expect(container).toBeInTheDocument();
  });

  test("TC_HERO_003 - HeroBanner root element exists", () => {
    const { container } = render(<HeroBanner />);
    expect(container.firstChild).toBeTruthy();
  });
});