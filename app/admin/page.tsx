import Link from "next/link";

const stats = [
  { label: "Applications received", value: "—", note: "Connect Supabase to load records" },
  { label: "Under review", value: "—", note: "Live application status" },
  { label: "Accepted", value: "—", note: "Live admission status" },
  { label: "New enquiries", value: "—", note: "Contact form connection pending" }
];

const sections = [
  { title: "Applications", detail: "Review applicant details, update application status and follow up securely.", status: "Secure sign-in required", href: "/admin/applications" },
  { title: "Contact enquiries", detail: "Read website messages and update their follow-up status.", status: "Secure inbox", href: "/admin/enquiries" },
  { title: "Programmes", detail: "Manage institution information and programme launch status.", status: "Preview", href: "/admin/programmes" },
  { title: "Announcements", detail: "Prepare notices for admissions, events and important updates.", status: "Preview", href: "/admin/announcements" },
  { title: "Website content", detail: "Plan updates to homepage text, institutional pages and FAQs.", status: "Preview", href: "/admin/content" }
];

export default function AdminPage() {
  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <Link href="/" className="admin-brand"><span className="admin-brand-mark">Z</span><span>ZOE FAMILY HUB<small>ADMINISTRATION</small></span></Link>
        <p className="admin-nav-label">WORKSPACE</p>
        <a className="admin-nav-item active" href="#overview">Overview</a>
        <Link className="admin-nav-item" href="/admin/applications">Applications</Link>
        <Link className="admin-nav-item" href="/admin/programmes">Programmes</Link>
        <Link className="admin-nav-item" href="/admin/announcements">Announcements</Link>
        <Link className="admin-nav-item" href="/admin/content">Website content</Link>
        <div className="admin-sidebar-bottom"><span className="admin-status-dot" /> Setup preview<br /><small>Secure access not connected</small></div>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar">
          <div><span className="admin-kicker">ZOE FAMILY HUB</span><h1>Admin workspace</h1></div>
          <div className="admin-top-actions"><Link className="admin-view-site" href="/admin/login">Admin sign-in setup</Link><Link className="admin-view-site" href="/">View website ↗</Link></div>
        </header>
        <div className="admin-notice"><strong>Setup preview</strong><span>This is the dashboard design only. No applicant records are shown or stored here. Connect Supabase and configure an authorised admin account before using live administration.</span></div>
        <section id="overview" className="admin-section">
          <div className="admin-section-heading"><div><span className="admin-kicker">AT A GLANCE</span><h2>Overview</h2></div><span className="admin-date">LIVE DATA · NOT CONNECTED</span></div>
          <div className="admin-stats">{stats.map((stat) => <article className="admin-stat" key={stat.label}><p>{stat.label}</p><strong>{stat.value}</strong><small>{stat.note}</small></article>)}</div>
        </section>
        <section id="management" className="admin-section">
          <div className="admin-section-heading"><div><span className="admin-kicker">CONTROL CENTRE</span><h2>Management areas</h2></div></div>
          <div className="admin-management-grid">{sections.map((item) => <article className="admin-management-card" key={item.title}><div className="admin-card-top"><span className="admin-card-icon">{item.title.slice(0,1)}</span><span className="admin-pill">{item.status}</span></div><h3>{item.title}</h3><p>{item.detail}</p><Link href={item.href}>Open related page ↗</Link></article>)}</div>
        </section>
        <section id="quick-links" className="admin-section admin-institutions">
          <div className="admin-section-heading"><div><span className="admin-kicker">INSTITUTIONAL STRUCTURE</span><h2>Institution status</h2></div></div>
          <div className="admin-institution-row"><div><b>01</b><span>ZOE EXPERIENCE SCHOOL OF LOVE AND MARRIAGE</span></div><em className="status-open">Active institution</em></div>
          <div className="admin-institution-row"><div><b>02</b><span>ZOE EXPERIENCE FELLOWSHIP</span></div><em>Coming soon</em></div>
          <div className="admin-institution-row"><div><b>03</b><span>ZOE EXPERIENCE SCHOOL OF MINISTRY</span></div><em>Coming soon</em></div>
        </section>
        <footer className="admin-footer">ZOE FAMILY HUB · ADMINISTRATION PREVIEW <Link href="/">Return to public website</Link></footer>
      </section>
    </main>
  );
}
