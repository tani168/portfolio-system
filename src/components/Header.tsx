import Link from "next/link";
import { navigation, site } from "@/lib/site";

export function Header() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto box-content flex max-w-page flex-wrap items-center justify-between gap-x-6 px-gutter py-3">
        <Link href="/" className="flex min-h-11 items-center font-serif text-title">
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-6">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="flex min-h-11 items-center underline-offset-4 hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
