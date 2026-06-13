import { useState, useEffect, useCallback } from "react";
import type { ThemeName } from "../types";

const THEMES: { key: ThemeName; label: string; icon: string }[] = [
  { key: "light-professional", label: "Light", icon: "☀️" },
  { key: "dark-professional", label: "Dark", icon: "🌙" },
  { key: "corporate-blue", label: "Blue", icon: "💼" },
  { key: "emerald-green", label: "Emerald", icon: "🌿" },
  { key: "purple-professional", label: "Purple", icon: "💜" },
  { key: "executive-grey", label: "Grey", icon: "⚫" },
];

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeName>(() => {
    try {
      const s = localStorage.getItem("rf-theme");
      if (s && THEMES.some(t => t.key === s)) return s as ThemeName;
    } catch {}
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark-professional";
    return "light-professional";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("rf-theme", theme); } catch {}
  }, [theme]);

  const setTheme = useCallback((t: ThemeName) => setThemeState(t), []);

  return { theme, setTheme, themes: THEMES };
}
