import type { ComponentPropsWithoutRef, ReactNode } from "react";
import {
  ArrowDownRight01Icon,
  ArrowUpRight01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { cn } from "@/lib/utils";

/**
 * The site's only button, in Carriera's style: a paper fill, a charcoal
 * fill, or a hairline outline on night. Sentence case, optional down-right
 * arrow.
 *
 * One component for both worlds: .astro files render it statically (no
 * client: directive, no JS shipped) and React islands import it directly.
 * Renders an <a> when `href` is given, otherwise a <button type="button">.
 * Pass `label` or children.
 *
 * IMPORTANT: in .astro call sites always pass `className`, never `class` —
 * Astro silently drops `class` on framework components.
 */

export type ButtonVariant =
  | "solid"
  | "solid-light"
  | "brand"
  | "muted"
  | "outline"
  | "outline-light"
  | "ghost";

export type ButtonSize = "xs" | "sm" | "base" | "lg" | "icon";

// Carriera's button: fixed heights, rounded-lg, medium weight, a ring
// outline on keyboard focus.
const base =
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg text-center font-medium transition-all duration-200 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

// sm is the compact button used in the navs, xs/icon are toolbar sizes.
const sizes: Record<ButtonSize, string> = {
  xs: "h-8 px-6 text-xs",
  sm: "h-9 px-6 text-sm",
  base: "h-10 px-8 text-base",
  lg: "h-11 px-8 text-base",
  icon: "size-9 text-sm",
};

const variants: Record<ButtonVariant, string> = {
  /* Paper fill on night: the main CTA. */
  solid: "bg-dark-background text-surface hover:bg-dark-background/90",
  /* Night fill: the CTA on charcoal cards. */
  "solid-light": "bg-background text-foreground hover:bg-background/80",
  brand: "bg-brand text-background hover:bg-brand/90",
  /* Charcoal fill: secondary actions beside a solid CTA. */
  muted: "bg-muted-surface text-foreground hover:bg-dark-surface",
  /* Hairline on night, for a quiet secondary action. */
  outline:
    "border border-border text-foreground hover:bg-muted-surface",
  "outline-light": "border border-surface/40 text-surface hover:border-surface",
  /* Quiet toolbar/icon actions; call sites set their own active colors. */
  ghost: "text-muted-foreground hover:text-foreground",
};

type AnchorProps = ComponentPropsWithoutRef<"a">;
type NativeButtonProps = ComponentPropsWithoutRef<"button">;

export type ButtonProps = Omit<AnchorProps & NativeButtonProps, "type"> & {
  label?: string;
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Full width, label left and arrow right (card CTAs). */
  block?: boolean;
  /** `true` points down-right; "up-right" for links that leave the page. */
  arrow?: boolean | "up-right";
  external?: boolean;
  type?: NativeButtonProps["type"];
  /** Astro call sites pass `class`; merged with className. */
  class?: string;
  children?: ReactNode;
};

export function Button({
  label,
  href,
  variant = "solid",
  size = "base",
  block = false,
  arrow = false,
  external = false,
  type,
  class: classProp,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(
    base,
    block ? "w-full justify-between" : "w-fit",
    sizes[size],
    variants[variant],
    classProp,
    className,
  );

  const content = (
    <>
      {label ?? children}
      {arrow ? (
        <HugeiconsIcon
          icon={arrow === "up-right" ? ArrowUpRight01Icon : ArrowDownRight01Icon}
          size={16}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      ) : null}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className={classes}
        {...(rest as AnchorProps)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type ?? "button"}
      className={classes}
      {...(rest as NativeButtonProps)}
    >
      {content}
    </button>
  );
}

export default Button;
