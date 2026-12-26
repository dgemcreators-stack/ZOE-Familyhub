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
        <Link className="admin-nav-item active" href="/admin/announcements">Announcements</Link>
        <Link className="admin-nav-item " href="/admin/content">Website content</Link>
        <div className="admin-sidebar-bottom"><span className="admin-status-dot" /> Setup preview<br /><small>Secure access not connected</small></div>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar"><div><span className="admin-kicker">COMMUNICATIONS</span><h1>Announcements</h1></div><Link className="admin-view-site" href="/admin">← Dashboard</Link></header>
        <div className="admin-notice"><strong>Preview only</strong><span>This area is prepared for future notices. No announcement can be published or sent from this preview.</span></div>
        
        <section className="admin-section"><div className="admin-section-heading"><div><span className="admin-kicker">NOTICE BOARD</span><h2>Announcement workspace</h2></div></div>
          <div className="admin-empty-state"><span className="admin-empty-icon">N</span><h2>No announcements have been published here</h2><p>When connected, authorised administrators can prepare and schedule public updates for the website.</p><div className="admin-empty-steps"><b>Planned publishing fields</b><span>Announcement title and message</span><span>Audience and publication status</span><span>Publish date and expiry date</span><span>Preview before publishing</span></div></div>
        </section>
        <footer className="admin-footer">ZOE FAMILY HUB · ADMINISTRATION PREVIEW <Link href="/">Return to public website</Link></footer>
      </section>
    </main>
  );
}
