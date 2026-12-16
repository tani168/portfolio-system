import Link from "next/link";
import type { ComponentProps } from "react";

export function TextLink({
  className = "",
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <Link
      className={`text-accent underline underline-offset-4 transition-colors hover:text-accent-hover ${className}`}
      {...props}
    />
  );
}
