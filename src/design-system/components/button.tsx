import { Slot } from "radix-ui";
import type { ComponentPropsWithRef, ReactNode } from "react";

import { cn } from "../cn";

export type ButtonVariant =
  "primary" | "secondary" | "ghost" | "danger" | "on-image" | "on-image-outline";
export type ButtonSize = "md" | "lg" | "xl" | "stack";

const base =
  "press inline-flex select-none items-center justify-center gap-1 text-center font-medium " +
  "disabled:pointer-events-none disabled:opacity-48 " +
  "aria-disabled:pointer-events-none aria-disabled:opacity-48";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover",
  secondary:
    "border border-line-strong bg-raised text-ink hover:border-ink-subtle hover:bg-surface",
  ghost: "text-ink hover:bg-sunken",
  danger: "bg-danger text-canvas hover:opacity-90",
  "on-image": "bg-paper text-paper-ink hover:opacity-92",
  "on-image-outline": "border border-on-image/50 text-on-image hover:bg-on-image/10",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-5.5 py-0.5 rounded-lg px-2 text-base",
  lg: "min-h-6.5 py-0.5 rounded-lg px-3 text-base",
  xl: "min-h-7 py-0.5 rounded-lg px-3 text-lg font-semibold",
  // Two short lines, for a row of equal choices.
  stack: "min-h-9 py-0.5 flex-col gap-0.5! rounded-lg px-0.5 text-lg leading-tight font-semibold",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
}: {
  variant?: ButtonVariant | undefined;
  size?: ButtonSize | undefined;
  fullWidth?: boolean | undefined;
} = {}): string {
  return cn(
    base,
    variants[variant],
    sizes[size],
    fullWidth ? "w-full" : "whitespace-nowrap large-text:whitespace-normal",
  );
}

type ButtonProps = ComponentPropsWithRef<"button"> & {
  variant?: ButtonVariant | undefined;
  size?: ButtonSize | undefined;
  fullWidth?: boolean | undefined;
  /** Render the child element (e.g. a router Link) with button styling. */
  asChild?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
};

/**
 * The only button in the product. `md` is 44px tall (the minimum comfortable
 * touch target); `lg` is 52px for primary actions used one-handed behind a bar;
 * `xl` is 56px, for the single main action of a screen.
 */
export function Button({
  variant,
  size,
  fullWidth,
  asChild = false,
  leadingIcon,
  trailingIcon,
  className,
  children,
  type,
  ...props
}: ButtonProps) {
  const classes = cn(buttonClasses({ variant, size, fullWidth }), className);

  if (asChild) {
    return (
      <Slot.Root className={classes} {...props}>
        {children}
      </Slot.Root>
    );
  }

  return (
    <button type={type ?? "button"} className={classes} {...props}>
      {leadingIcon}
      {children}
      {trailingIcon}
    </button>
  );
}
