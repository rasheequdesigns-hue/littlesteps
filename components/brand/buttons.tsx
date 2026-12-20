import type { ComponentPropsWithoutRef, ReactNode } from "react";

/**
 * ============================================================================
 * Little Steps - BrandButton
 * ============================================================================
 * The single button primitive for the whole brand. Renders an <a> when an
 * `href` is given, otherwise a <button>, so the same look powers links and
 * actions. All colours come from the brand tokens via Tailwind utilities.
 * ============================================================================
 */

export type ButtonVariant =
  | "primary"
  | "accent"
  | "sun"
  | "ghost"
  | "outline"
  | "dark";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-extrabold transition-all duration-300 focus-visible:outline-none active:scale-[0.98] whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-60";

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2.5 text-sm",
  md: "px-6 py-3.5 text-sm sm:text-base",
  lg: "px-7 py-4 text-base",
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-forest text-white shadow-soft hover:bg-forest-800 hover:shadow-glow",
  accent:
    "bg-fresh-600 text-white shadow-soft hover:bg-fresh-700 hover:shadow-glow",
  sun: "bg-sunshine text-ink shadow-soft hover:bg-sun-600",
  ghost:
    "border-2 border-forest/15 bg-white/70 text-forest backdrop-blur hover:border-forest/40 hover:bg-white",
  outline: "border-2 border-forest text-forest hover:bg-forest hover:text-white",
  dark: "bg-forest-800 text-white hover:bg-forest-900",
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type AnchorProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"a">, "className" | "children"> & {
    href: string;
  };

type NativeButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & {
    href?: undefined;
  };

export type BrandButtonProps = AnchorProps | NativeButtonProps;

export function BrandButton(props: BrandButtonProps) {
  const { variant = "primary", size = "md", className = "", children } = props;
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if ((props as AnchorProps).href) {
    const {
      href,
      variant: _v,
      size: _s,
      className: _c,
      children: _ch,
      ...anchorRest
    } = props as AnchorProps;
    void _v;
    void _s;
    void _c;
    void _ch;
    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    className: _c,
    children: _ch,
    type = "button",
    ...buttonRest
  } = props as NativeButtonProps;
  void _v;
  void _s;
  void _c;
  void _ch;
  return (
    <button type={type} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
