"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
      title={isDark ? "Modo claro" : "Modo escuro"}
      className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-border bg-card text-foreground shadow-sm transition hover:border-primary/30 hover:shadow-md hover:shadow-primary/10"
    >
      <span
        className={`absolute inset-0 bg-gradient-to-br transition-opacity duration-300 ${
          isDark
            ? "from-slate-800/80 to-slate-900/80 opacity-100"
            : "from-teal-50/80 to-cyan-50/60 opacity-0 group-hover:opacity-100"
        }`}
        aria-hidden
      />
      <Sun
        className={`relative h-[18px] w-[18px] text-amber-500 transition-all duration-300 ${
          isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
        }`}
        strokeWidth={2}
      />
      <Moon
        className={`absolute h-[18px] w-[18px] text-teal-300 transition-all duration-300 ${
          isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
        }`}
        strokeWidth={2}
      />
    </button>
  );
}
