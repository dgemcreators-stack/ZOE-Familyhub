export default function Loading() {
  return (
    <main
      aria-live="polite"
      aria-busy="true"
      style={{
        minHeight: "55vh",
        display: "grid",
        placeItems: "center",
        padding: "48px 24px",
        background: "var(--ivory)",
        color: "var(--navy)",
        textAlign: "center"
      }}
    >
      <div>
        <div className="eyebrow">ZOE FAMILY HUB</div>
        <p style={{ fontFamily: "Georgia, serif", fontSize: 24 }}>Preparing your page…</p>
      </div>
    </main>
  );
}
