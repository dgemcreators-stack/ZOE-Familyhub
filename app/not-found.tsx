import Link from "next/link";
import PageShell from "../components/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <main>
        <section className="page-hero">
          <div className="container">
            <div className="eyebrow">ZOE FAMILY HUB</div>
            <h1>Page not found</h1>
            <p>The page you are looking for may have moved, or the address may be incorrect.</p>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="content-copy">
              <h2>Let’s get you back on track.</h2>
              <p>Return to the homepage to explore our institutions and available information.</p>
              <Link className="button-gold" href="/">Return to homepage</Link>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
