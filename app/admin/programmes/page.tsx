import Link from "next/link";

export default function AdminSectionPage() {
  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <Link href="/" className="admin-brand"><span className="admin-brand-mark">Z</span><span>ZOE FAMILY HUB<small>ADMINISTRATION</small></span></Link>
        <p className="admin-nav-label">WORKSPACE</p>
        <Link className="admin-nav-item" href="/admin">Overview</Link>
        <Link className="admin-nav-item " href="/admin/applications">Applications</Link>
        <Link className="admin-nav-item active" href="/admin/programmes">Programmes</Link>
        <Link className="admin-nav-item " href="/admin/announcements">Announcements</Link>
        <Link className="admin-nav-item " href="/admin/content">Website content</Link>
        <div className="admin-sidebar-bottom"><span className="admin-status-dot" /> Setup preview<br /><small>Secure access not connected</small></div>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar"><div><span className="admin-kicker">INSTITUTION MANAGEMENT</span><h1>Programmes</h1></div><Link className="admin-view-site" href="/admin">← Dashboard</Link></header>
        <div className="admin-notice"><strong>Preview only</strong><span>Institution names and launch statuses are shown for planning. Editing and publishing are disabled until authorised admin access and content storage are configured.</span></div>
        
        <section className="admin-section"><div className="admin-section-heading"><div><span className="admin-kicker">THREE INSTITUTIONS</span><h2>Institution directory</h2></div></div>
          <div className="admin-programme-list">
            <article><span className="admin-programme-number">01</span><div><h3>ZOE EXPERIENCE SCHOOL OF LOVE AND MARRIAGE</h3><p>Primary active institution. Admissions interest form is available.</p><small className="status-open">ACTIVE INSTITUTION</small></div><Link href="/zesolam">View page ↗</Link></article>
            <article><span className="admin-programme-number">02</span><div><h3>ZOE EXPERIENCE FELLOWSHIP</h3><p>Institution page prepared; public launch remains pending.</p><small>COMING SOON</small></div><Link href="/fellowship">View page ↗</Link></article>
            <article><span className="admin-programme-number">03</span><div><h3>ZOE EXPERIENCE SCHOOL OF MINISTRY</h3><p>Institution page prepared; public launch remains pending.</p><small>COMING SOON</small></div><Link href="/ministry">View page ↗</Link></article>
          </div>
        </section>
        <footer className="admin-footer">ZOE FAMILY HUB · ADMINISTRATION PREVIEW <Link href="/">Return to public website</Link></footer>
      </section>
    </main>
  );
}
