"use client";

import { useId, type ComponentProps } from "react";

const base =
  "w-full rounded-card border px-6 py-3 text-body transition-colors placeholder:text-ink-muted focus-visible:outline-accent";

const states = {
  default: "border-ink-muted bg-surface text-ink hover:border-ink",
  error: "border-danger bg-surface text-ink",
  disabled: "cursor-not-allowed border-ink-muted bg-line text-ink-muted",
};

export type FormFieldProps = Omit<
  ComponentProps<"input">,
  "children" | "defaultValue" | "disabled"
> & {
  /** Підпис над полем. */
  label: string;
  /** Початкове значення: з ним поле заповнене. */
  defaultValue?: string;
  /** Поле в стані помилки: межа `danger` і повідомлення під ним. */
  error?: boolean;
  /** Текст помилки: що не так і як виправити. */
  errorText?: string;
  /** Поле недоступне: не редагується й не отримує фокус. */
  disabled?: boolean;
};

/** Однорядкове текстове поле з підписом і повідомленням про помилку. */
export function FormField({
  label,
  error = false,
  errorText,
  disabled = false,
  id,
  type = "text",
  className = "",
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  ...props
}: FormFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  // A disabled field cannot be fixed by the user, so it shows no error.
  const showError = error && !disabled;
  const message = showError ? errorText : undefined;
  const state = disabled ? "disabled" : showError ? "error" : "default";

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-body text-ink">
        {label}
      </label>
      <input
        {...props}
        id={inputId}
        type={type}
        disabled={disabled}
        className={`${base} ${states[state]} ${className}`}
        aria-invalid={showError || invalid}
        aria-describedby={
          [describedBy, message && errorId].filter(Boolean).join(" ") ||
          undefined
        }
      />
      {message && (
        <p id={errorId} className="flex items-start gap-2 text-caption text-danger">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="size-4 shrink-0"
          >
            <circle cx="8" cy="8" r="6.25" />
            <path d="M8 4.75v4M8 11.25v.01" />
          </svg>
          {message}
        </p>
      )}
    </div>
  );
}
