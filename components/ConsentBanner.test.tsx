import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import ConsentBanner from "./ConsentBanner";

describe("ConsentBanner", () => {
  beforeEach(() => {
    localStorage.clear();
    document.getElementById("ga-script")?.remove();
  });

  it("loads analytics only after accepting, and remembers the choice", () => {
    const { unmount } = render(<ConsentBanner />);
    expect(document.getElementById("ga-script")).toBeNull();
    fireEvent.click(screen.getByText("[ACCEPT]"));
    expect(document.getElementById("ga-script")).not.toBeNull();
    expect(screen.queryByText("[ACCEPT]")).toBeNull();
    unmount();
    render(<ConsentBanner />);
    expect(screen.queryByText("[ACCEPT]")).toBeNull();
  });

  it("never loads analytics when declined", () => {
    render(<ConsentBanner />);
    fireEvent.click(screen.getByText("[DECLINE]"));
    expect(document.getElementById("ga-script")).toBeNull();
    expect(localStorage.getItem("analytics-consent")).toBe("denied");
  });
});
