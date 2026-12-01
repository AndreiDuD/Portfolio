"use client";

import { useTheme } from "@/context/theme-context";
import { LuMoon, LuSun } from "react-icons/lu";

export default function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className="ml-2 grid h-9 w-9 place-items-center rounded-lg text-fg2 transition-colors hover:bg-raised hover:text-fg"
      aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
      onClick={toggleTheme}
    >
      {theme === "light" ? <LuMoon size={16} /> : <LuSun size={16} />}
    </button>
  );
}
