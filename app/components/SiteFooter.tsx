import { displayUrl, links, profile } from "../content";

export default function SiteFooter() {
  const professional = links.filter((link) => link.professional);
  const other = links.filter((link) => !link.professional);
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="on-dark bg-black text-white print:hidden">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5">
          <p className="label text-neutral-400">Contact</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
            Get in touch
          </h2>
          <p className="mt-5 max-w-sm leading-relaxed text-neutral-300">
            {profile.availability}. Reach me through any of the channels
            listed here.
          </p>
        </div>

        <dl className="divide-y divide-neutral-800 border-y border-neutral-800 md:col-span-6 md:col-start-7">
          {profile.email && (
            <Row label="Email">
              <a href={`mailto:${profile.email}`} className="link break-all">
                {profile.email}
              </a>
            </Row>
          )}
          {professional.map((link) => (
            <Row key={link.href} label={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link break-all"
              >
                {displayUrl(link.href)}
              </a>
            </Row>
          ))}
          <Row label="Location">{profile.location}</Row>
          {other.length > 0 && (
            <Row label="Elsewhere">
              <ul className="flex flex-wrap gap-x-5 gap-y-1">
                {other.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Row>
          )}
        </dl>
      </div>

      <div className="border-t border-neutral-800">
        <div className="container-page flex flex-col gap-1 py-6 text-xs text-neutral-400 sm:flex-row sm:justify-between">
          <p>
            © {year} {profile.name}
          </p>
          <p>
            {profile.institution} · {profile.location}
          </p>
        </div>
      </div>
    </footer>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5 py-4 sm:grid-cols-[8rem_1fr] sm:items-baseline sm:gap-4">
      <dt className="label text-neutral-400">{label}</dt>
      <dd className="text-neutral-100">{children}</dd>
    </div>
  );
}
