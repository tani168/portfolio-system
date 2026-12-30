import { TextLink } from "@/components/TextLink";
import { site } from "@/lib/site";

/** Футер сайту. Бокові поля, ширину й верхню лінію задає `src/app/layout.tsx`. */
export function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 py-8">
        <p className="text-caption text-ink-muted">{site.name} · UX/UI designer</p>
        <ul className="flex flex-wrap gap-6">
          <li>
            <TextLink href={`mailto:${site.email}`}>Email</TextLink>
          </li>
          {site.profiles.map(({ label, href }) => (
            <li key={label}>
              <TextLink href={href}>{label}</TextLink>
            </li>
          ))}
        </ul>
    </footer>
  );
}
