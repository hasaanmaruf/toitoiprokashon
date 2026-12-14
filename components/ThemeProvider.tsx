"use client";

import { useEffect } from "react";
import { applyTheme, loadTheme } from "@/lib/theme";

/** Applies the saved admin theme on every page. */
export default function ThemeProvider() {
  useEffect(() => {
    applyTheme(loadTheme());
  }, []);
  return null;
}
