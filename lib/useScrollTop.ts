"use client";
import { useEffect } from "react";

/** Each step of the journey opens at the top, wherever the last screen was scrolled to. */
export function useScrollTop() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
}
