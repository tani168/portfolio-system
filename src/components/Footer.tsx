import { TextLink } from "@/components/TextLink";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-gutter py-8">
        <p className="text-sm text-muted">{site.name} · UX/UI designer</p>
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
      </div>
    </footer>
  );
}
