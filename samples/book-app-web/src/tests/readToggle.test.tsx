import React from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import App from "../App";

afterEach(() => {
  cleanup();
});

describe("read status toggle", () => {
  it("marks an unread book as read and updates the stats", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Unread: mark Atomic Habits as read" }));

    expect(screen.getByRole("button", { name: "Read: mark Atomic Habits as unread" })).toBeTruthy();
    const stats = screen.getByRole("region", { name: /reading stats/i });
    expect(within(stats).getByLabelText("Read: 8")).toBeTruthy();
    expect(within(stats).getByLabelText("Unread: 4")).toBeTruthy();
  });

  it("removes a book from the unread filter after it is marked as read", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("Status"), { target: { value: "unread" } });
    expect(screen.getByRole("heading", { name: "5 books shown" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Unread: mark Atomic Habits as read" }));

    expect(screen.getByRole("heading", { name: "4 books shown" })).toBeTruthy();
    expect(screen.queryByRole("article", { name: /atomic habits/i })).toBeNull();
  });
});
