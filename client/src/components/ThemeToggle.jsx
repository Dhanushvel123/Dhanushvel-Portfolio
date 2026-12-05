import { useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

const current = () => document.documentElement.getAttribute("data-theme") || "light";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(current);
  const next = theme === "dark" ? "light" : "dark";

  const toggle = () => {
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage can be blocked; the theme still changes for this visit */
    }
    setTheme(next);
  };

  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      {theme === "dark" ? <FiSun /> : <FiMoon />}
    </button>
  );
}