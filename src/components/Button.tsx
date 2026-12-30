"use client";

import Link from "next/link";
import { useId, type ComponentProps, type MouseEvent, type ReactNode } from "react";

const base =
  "inline-flex items-center justify-center rounded-control border text-center text-button transition-colors";

// Vertical padding keeps both sizes at least 44px high.
const sizes = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

const tones = {
  light: {
    focus: "focus-visible:outline-accent",
    hint: "text-ink-muted",
    primary: {
      enabled: "border-ink bg-ink text-canvas hover:border-accent hover:bg-accent",
      disabled: "cursor-not-allowed border-line bg-line text-ink-muted",
    },
    secondary: {
      enabled: "border-ink-muted text-ink hover:border-ink hover:bg-surface",
      disabled: "cursor-not-allowed border-line text-ink-muted",
    },
  },
  dark: {
    focus: "focus-visible:outline-accent-inverse",
    hint: "text-canvas",
    primary: {
      enabled:
        "border-canvas bg-canvas text-ink hover:border-accent-inverse hover:bg-accent-inverse",
      disabled: "cursor-not-allowed border-ink-muted bg-ink-muted text-canvas",
    },
    secondary: {
      enabled: "border-canvas text-canvas hover:bg-canvas hover:text-ink",
      disabled: "cursor-not-allowed border-ink-muted text-line",
    },
  },
};

type CommonProps = {
  /** Основна (заливка) чи другорядна (лише межа). */
  variant?: "primary" | "secondary";
  /** Звичайний чи великий розмір. */
  size?: keyof typeof sizes;
  /** Кнопка стоїть на темному фоні (`bg-ink`). */
  onDark?: boolean;
  /** Вимикає дію, але кнопка лишається у фокусі (`aria-disabled`). */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою, чому вона не працює. */
  disabledHint?: string;
  /** Текст кнопки. */
  children: ReactNode;
  /** Додаткові класи для самої кнопки. */
  className?: string;
};

type LinkButtonProps = CommonProps &
  Omit<ComponentProps<typeof Link>, keyof CommonProps>;

type NativeButtonProps = CommonProps &
  Omit<ComponentProps<"button">, keyof CommonProps> & { href?: undefined };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

/** Кнопка: з `href` веде на іншу сторінку, без нього виконує дію. */
export function Button({
  variant = "primary",
  size = "md",
  onDark = false,
  disabled = false,
  disabledHint,
  children,
  className = "",
  "aria-describedby": describedBy,
  ...props
}: ButtonProps) {
  const hintId = useId();
  const tone = tones[onDark ? "dark" : "light"];
  const hint = disabled ? disabledHint : undefined;
  const shared = {
    className: `${base} ${sizes[size]} ${tone.focus} ${tone[variant][disabled ? "disabled" : "enabled"]} ${className}`,
    "aria-describedby":
      [describedBy, hint && hintId].filter(Boolean).join(" ") || undefined,
  };

  let control: ReactNode;

  if (props.href === undefined) {
    const { onClick, type = "button", ...rest } = props;
    control = (
      <button
        {...rest}
        {...shared}
        type={type}
        aria-disabled={disabled || undefined}
        // aria-disabled alone blocks nothing, so the click (and form submit) is stopped here.
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          if (disabled) event.preventDefault();
          else onClick?.(event);
        }}
      >
        {children}
      </button>
    );
  } else if (disabled) {
    // Without href there is nothing to open, not even in a new tab.
    control = (
      <a {...shared} role="link" aria-disabled="true" tabIndex={0}>
        {children}
      </a>
    );
  } else {
    control = (
      <Link {...props} {...shared}>
        {children}
      </Link>
    );
  }

  // The wrapper is always there, so toggling `disabled` does not remount a focused button.
  return (
    <span className="inline-flex flex-col items-start gap-2">
      {control}
      {hint && (
        <span id={hintId} className={`text-caption ${tone.hint}`}>
          {hint}
        </span>
      )}
    </span>
  );
}
