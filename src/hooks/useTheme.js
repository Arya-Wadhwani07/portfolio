import { useCallback, useEffect, useState } from "react";

const KEY = "theme";

function initialTheme() {
  if (typeof document === "undefined") return "light";
  const set = document.documentElement.getAttribute("data-theme");
  if (set === "light" || set === "dark") return set;
  return "light";
}

/** Light/dark theme stored on <html data-theme>. The first paint is set by an inline script in public/index.html. */
export default function useTheme() {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#11100e" : "#f4f1ea");
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(KEY, next);
      } catch (_) {
        /* private mode: ignore */
      }
      return next;
    });
  }, []);

  return [theme, toggle];
}
