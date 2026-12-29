import React from "react";

export type Theme = "light" | "dark";

type ThemeToggleProps = {
  theme: Theme;
  onToggle: () => void;
};

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === "dark";

  return (
    <button type="button" className="theme-toggle" aria-pressed={isDark} onClick={onToggle}>
      <span aria-hidden="true">{isDark ? "☾" : "☀"}</span>
      Dark theme
    </button>
  );
}
