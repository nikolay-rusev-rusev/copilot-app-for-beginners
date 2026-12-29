import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import App, { themeStorageKey } from "../App";

describe("theme toggle", () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  afterEach(() => {
    localStorage.clear();
  });

  it("starts in the light theme with an unpressed, labeled toggle", () => {
    render(<App />);

    const toggle = screen.getByRole("button", { name: /dark theme/i });
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  it("switches to dark and back, saving the choice", async () => {
    const user = userEvent.setup();
    render(<App />);
    const toggle = screen.getByRole("button", { name: /dark theme/i });

    await user.click(toggle);
    expect(toggle.getAttribute("aria-pressed")).toBe("true");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem(themeStorageKey)).toBe("dark");

    await user.click(toggle);
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem(themeStorageKey)).toBe("light");
  });

  it("restores a saved dark theme on load", () => {
    localStorage.setItem(themeStorageKey, "dark");
    render(<App />);

    expect(screen.getByRole("button", { name: /dark theme/i }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    expect(document.documentElement.dataset.theme).toBe("dark");
  });
});
