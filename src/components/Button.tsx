import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  primary: "bg-accent text-on-accent border-accent hover:bg-accent-hover",
  secondary: "border-line-strong text-ink hover:bg-surface",
};

type ButtonProps = ComponentProps<typeof Link> & {
  variant?: keyof typeof variants;
};

// A link styled as a button: every call to action on this site navigates.
export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <Link
      className={`inline-flex min-h-11 items-center justify-center rounded-md border px-6 py-2 font-semibold transition-colors ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
