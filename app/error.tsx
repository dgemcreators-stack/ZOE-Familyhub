"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Website page error:", error);
  }, [error]);

  return (
    <main style={{ minHeight: "70vh", display: "grid", placeItems: "center", padding: 24, background: "var(--ivory)" }}>
      <section style={{ maxWidth: 620, background: "#fff", padding: 36, border: "1px solid #e8e2d7" }}>
        <div className="eyebrow">ZOE FAMILY HUB</div>
        <h1 style={{ color: "var(--navy)", font: "38px Georgia, serif" }}>Something went wrong</h1>
        <p style={{ color: "var(--muted)", lineHeight: 1.8 }}>This page could not be displayed just now. You can try again or return to the homepage.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 24 }}>
          <button className="button-gold" onClick={() => reset()}>Try again</button>
          <Link className="button-outline" style={{ color: "var(--navy)", borderColor: "var(--gold)" }} href="/">Homepage</Link>
        </div>
      </section>
    </main>
  );
}
