import Link from "next/link";

export default function AdminSectionPage() {
  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <Link href="/" className="admin-brand"><span className="admin-brand-mark">Z</span><span>ZOE FAMILY HUB<small>ADMINISTRATION</small></span></Link>
        <p className="admin-nav-label">WORKSPACE</p>
        <Link className="admin-nav-item" href="/admin">Overview</Link>
        <Link className="admin-nav-item active" href="/admin/applications">Applications</Link>
        <Link className="admin-nav-item " href="/admin/programmes">Programmes</Link>
        <Link className="admin-nav-item " href="/admin/announcements">Announcements</Link>
        <Link className="admin-nav-item " href="/admin/content">Website content</Link>
        <div className="admin-sidebar-bottom"><span className="admin-status-dot" /> Setup preview<br /><small>Secure access not connected</small></div>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar"><div><span className="admin-kicker">ADMISSIONS OFFICE</span><h1>Applications</h1></div><Link className="admin-view-site" href="/admin">← Dashboard</Link></header>
        <div className="admin-notice"><strong>Preview only</strong><span>Live applicant records are intentionally unavailable until Supabase is connected and an authorised administrator signs in. This screen does not contain sample personal information.</span></div>
        
        <section className="admin-section"><div className="admin-section-heading"><div><span className="admin-kicker">ZESOLAM ADMISSIONS</span><h2>Application register</h2></div><span className="admin-pill">Not connected</span></div>
          <div className="admin-empty-state"><span className="admin-empty-icon">A</span><h2>No application records loaded</h2><p>Once the database and secure administrator access are configured, authorised staff will be able to review submissions here.</p><div className="admin-empty-steps"><b>Planned tools</b><span>Search by applicant reference</span><span>Filter by submission date and status</span><span>Open an application securely</span><span>Update review status and follow-up notes</span></div><Link className="admin-view-site" href="/apply">View public application form ↗</Link></div>
        </section>
        <footer className="admin-footer">ZOE FAMILY HUB · ADMINISTRATION PREVIEW <Link href="/">Return to public website</Link></footer>
      </section>
    </main>
  );
}
