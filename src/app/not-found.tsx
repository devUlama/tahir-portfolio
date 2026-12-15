import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell error-page">
      <p className="eyebrow">Error 404</p>
      <h1>Page not found<span className="accent">.</span></h1>
      <Link className="button primary" href="/#projects">Browse projects</Link>
    </section>
  );
}
