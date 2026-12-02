import { useState, useEffect, useMemo } from "react";
import type { ThemeTokens } from "../types/portfolio";

export function useTheme(defaultDark: boolean = true) {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === "undefined") return defaultDark;
    const saved = localStorage.getItem("portfolio-theme");
    return saved !== null ? saved === "dark" : defaultDark;
  });

  useEffect(() => {
    localStorage.setItem("portfolio-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  const theme: ThemeTokens = useMemo(
    () => ({
      bg: darkMode
        ? "bg-[#09090B] text-[#FAFAFA]"
        : "bg-slate-50 text-slate-900",
      navBg: darkMode
        ? "bg-[#09090B]/85 border-[#27272A]/80"
        : "bg-white/85 border-slate-200/90",
      card: darkMode
        ? "bg-[#18181B]/95 border-[#27272A] hover:border-sky-500/40 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-sky-500/5"
        : "bg-white border-slate-200 hover:border-sky-400/50 hover:-translate-y-0.5 shadow-sm hover:shadow-md",
      cardStatic: darkMode
        ? "bg-[#18181B]/95 border-[#27272A]"
        : "bg-white border-slate-200 shadow-sm",
      mutedText: darkMode ? "text-[#A1A1AA]" : "text-slate-600",
      subtleBg: darkMode
        ? "bg-zinc-900/90 border-zinc-800"
        : "bg-slate-100 border-slate-200",
      badge: darkMode
        ? "bg-zinc-900 text-zinc-300 border-zinc-800"
        : "bg-slate-100 text-slate-700 border-slate-200",
      input: darkMode
        ? "bg-zinc-950 border-zinc-800 text-zinc-100 placeholder-zinc-500 focus:border-sky-400"
        : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-sky-500",
    }),
    [darkMode],
  );

  return { darkMode, toggleTheme, theme };
}
