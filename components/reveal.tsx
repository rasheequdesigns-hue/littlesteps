"use client";

import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Kept for API compatibility; instant render avoids refresh lag. */
  delay?: number;
  className?: string;
  /** Render as a different element (defaults to div). */
  as?: "div" | "section" | "li" | "article" | "header";
}

/**
 * Reveal
 * ------
 * Renders content immediately visible on SSR and page refresh so there is
 * zero fade-in stall or blank flash while hydrating.
 */
export function Reveal({ children, className = "", as = "div" }: RevealProps) {
  const Tag = as as "div";
  return <Tag className={className}>{children}</Tag>;
}
