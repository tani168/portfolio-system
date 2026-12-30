"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type FocusEvent } from "react";
import { navigation, site } from "@/lib/site";

const item = "flex min-h-11 items-center underline-offset-8 transition-colors";

export type NavigationProps = {
  /** Адреса активного пункту. Без неї береться адреса відкритої сторінки. */
  activeHref?: string;
};

/**
 * Шапка сайту: ім'я, пункти меню й CV; на вузькому екрані пункти ховаються під кнопку Menu.
 * Бокові поля задає сторінка: нижче `md` вони мають бути 24px, щоб меню стало на всю ширину.
 */
export function Navigation({ activeHref }: NavigationProps) {
  const pathname = usePathname();
  const current = activeHref ?? pathname;
  // The menu remembers the page it was opened on, so going to another page closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenOn(null);
      buttonRef.current?.focus();
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  // Tabbing out of the header closes the menu, so it never covers the focused element.
  const closeOnLeave = (event: FocusEvent<HTMLElement>) => {
    const next = event.relatedTarget;
    if (next && !event.currentTarget.contains(next)) setOpenOn(null);
  };

  return (
    <header className="relative" onBlur={closeOnLeave}>
      <div className="flex items-center justify-between gap-6 py-2 md:py-4">
        <Link href="/" className="flex min-h-11 items-center font-serif text-title transition-colors hover:text-accent">
          {site.name}
        </Link>
        <nav aria-label="Main">
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls={listId}
            onClick={() => setOpenOn(open ? null : pathname)}
            className="flex min-h-11 items-center gap-2 transition-colors hover:text-accent md:hidden"
          >
            Menu
            <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 fill-none stroke-current">
              <path d={open ? "M5 5l10 10M15 5L5 15" : "M3 7h14M3 13h14"} strokeWidth="1.5" />
            </svg>
          </button>
          <ul
            id={listId}
            className={`${open ? "flex" : "hidden"} absolute -inset-x-6 top-full z-10 flex-col gap-2 border-b border-line bg-canvas px-6 py-4 md:static md:flex md:flex-row md:gap-8 md:border-0 md:p-0`}
          >
            {navigation.map(({ label, href }) => {
              const exact = current === href;
              const active = exact || current.startsWith(`${href}/`);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={exact ? "page" : active ? "true" : undefined}
                    onClick={() => setOpenOn(null)}
                    className={`${item} hover:text-accent ${active ? "underline decoration-2" : ""}`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            <li>
              <a
                href={site.cv}
                download
                onClick={() => setOpenOn(null)}
                className={`${item} gap-2 text-accent hover:text-ink`}
              >
                CV <span aria-hidden="true">↓</span>
                <span className="sr-only">(download)</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
