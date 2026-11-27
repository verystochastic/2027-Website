"use client";

/**
 * Light/dark toggle, set as a word in small caps like the rest of the
 * navigation. The initial theme is applied by the inline script in
 * layout.tsx; this flips the class and remembers the choice. Which word is
 * shown is decided by CSS, so no React state (and no hydration mismatch).
 */
export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* storage blocked — the toggle still works for this page view */
    }
  }

  return (
    <button type="button" onClick={toggle} className="theme-toggle" aria-label="Toggle dark mode">
      <span className="to-dark">Dark</span>
      <span className="to-light">Light</span>
    </button>
  );
}
