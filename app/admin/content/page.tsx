import Link from "next/link";

export default function AdminSectionPage() {
  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <Link href="/" className="admin-brand"><span className="admin-brand-mark">Z</span><span>ZOE FAMILY HUB<small>ADMINISTRATION</small></span></Link>
        <p className="admin-nav-label">WORKSPACE</p>
        <Link className="admin-nav-item" href="/admin">Overview</Link>
        <Link className="admin-nav-item " href="/admin/applications">Applications</Link>
        <Link className="admin-nav-item " href="/admin/programmes">Programmes</Link>
        <Link className="admin-nav-item " href="/admin/announcements">Announcements</Link>
        <Link className="admin-nav-item active" href="/admin/content">Website content</Link>
        <div className="admin-sidebar-bottom"><span className="admin-status-dot" /> Setup preview<br /><small>Secure access not connected</small></div>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar"><div><span className="admin-kicker">CONTENT MANAGEMENT</span><h1>Website content</h1></div><Link className="admin-view-site" href="/admin">← Dashboard</Link></header>
        <div className="admin-notice"><strong>Preview only</strong><span>This page is a planning view. Website text is not editable or publishable from this screen yet.</span></div>
        
        <section className="admin-section"><div className="admin-section-heading"><div><span className="admin-kicker">PUBLIC WEBSITE</span><h2>Content areas</h2></div></div>
          <div className="admin-management-grid">
            <article className="admin-management-card"><div className="admin-card-top"><span className="admin-card-icon">H</span><span className="admin-pill">Current page</span></div><h3>Homepage</h3><p>Welcome message, vision, institutional cards and calls to action.</p><Link href="/">Preview homepage ↗</Link></article>
            <article className="admin-management-card"><div className="admin-card-top"><span className="admin-card-icon">Z</span><span className="admin-pill">Current page</span></div><h3>Love & Marriage</h3><p>Institution overview, admissions information and learning journey.</p><Link href="/zesolam">Preview page ↗</Link></article>
            <article className="admin-management-card"><div className="admin-card-top"><span className="admin-card-icon">F</span><span className="admin-pill">Coming soon</span></div><h3>Fellowship</h3><p>Public institution introduction and launch status.</p><Link href="/fellowship">Preview page ↗</Link></article>
            <article className="admin-management-card"><div className="admin-card-top"><span className="admin-card-icon">M</span><span className="admin-pill">Coming soon</span></div><h3>School of Ministry</h3><p>Public institution introduction and launch status.</p><Link href="/ministry">Preview page ↗</Link></article>
          </div>
        </section>
        <footer className="admin-footer">ZOE FAMILY HUB · ADMINISTRATION PREVIEW <Link href="/">Return to public website</Link></footer>
      </section>
    </main>
  );
}
