import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page py-24 md:py-36">
      <p className="label">Error 404</p>
      <h1 className="mt-5 font-serif text-5xl leading-tight md:text-7xl">Page not found</h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-700">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/" className="btn btn-primary mt-10">
        Return to the home page
      </Link>
    </section>
  );
}
