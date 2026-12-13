/** Page title block used at the top of the inner pages. */
export function PageHeader({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="container-page pt-14 pb-12 md:pt-24 md:pb-16">
      <p className="label">{label}</p>
      <h1 className="mt-5 font-serif text-5xl leading-[1.02] tracking-[-0.02em] md:text-7xl">
        {title}
      </h1>
      {intro && (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-700">
          {intro}
        </p>
      )}
      {children}
    </header>
  );
}

/** A numbered section with its heading in a left column. */
export function Section({
  index,
  title,
  id,
  children,
}: {
  index: string;
  title: string;
  id?: string;
  children: React.ReactNode;
}) {
  const headingId = `${id ?? title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="container-page">
      <div className="grid gap-6 border-t border-black py-14 md:grid-cols-12 md:gap-10 md:py-20">
        <div className="md:col-span-3">
          <p className="label">{index}</p>
          <h2 id={headingId} className="mt-2 font-serif text-3xl leading-tight">
            {title}
          </h2>
        </div>
        <div className="md:col-span-9">{children}</div>
      </div>
    </section>
  );
}
