"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Stats = { applications: number; reviewing: number; accepted: number; enquiries: number };
const sections = [
  { title: "Applications", detail: "Review applicant details, update application status and follow up securely.", status: "Live workspace", href: "/admin/applications" },
  { title: "Contact enquiries", detail: "Read website messages and update their follow-up status.", status: "Live inbox", href: "/admin/enquiries" },
  { title: "Programmes", detail: "View the three institutions and their current launch status.", status: "Institution overview", href: "/admin/programmes" },
  { title: "Publishing studio", detail: "Publish text, images or combined updates to the homepage or any institution.", status: "Content studio", href: "/admin/publishing" },
  { title: "Lecturers", detail: "Add lecturer profiles, biographies and photographs to institution pages.", status: "People directory", href: "/admin/lecturers" },
  { title: "Announcements", detail: "Create drafts and publish notices to the public website.", status: "Live publishing", href: "/admin/announcements" },
  { title: "Website content", detail: "Edit homepage, About and ZESOLAM introduction text.", status: "Live editor", href: "/admin/content" },
  { title: "Logo & branding", detail: "Upload one official logo and apply it across the website header and footer.", status: "Shared brand settings", href: "/admin/branding" }
];

export default function AdminPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);
  async function load() {
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/admin/stats", { cache: "no-store" });
      const result = await response.json();
      if (response.status === 401 || response.status === 403) { window.location.href = "/admin/login"; return; }
      if (!response.ok) throw new Error(result.error || "Dashboard data could not be loaded.");
      setStats(result.stats);
    } catch (err) { setError(err instanceof Error ? err.message : "Dashboard data could not be loaded."); }
    finally { setBusy(false); }
  }
  useEffect(() => { void load(); }, []);
  async function signOut() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }
  const cards = [
    { label: "Applications received", value: stats?.applications, note: "All submitted applications" },
    { label: "Under review", value: stats?.reviewing, note: "Applications being reviewed" },
    { label: "Accepted", value: stats?.accepted, note: "Accepted applications" },
    { label: "New enquiries", value: stats?.enquiries, note: "Messages awaiting attention" }
  ];
  return <main className="admin-shell">
    <aside className="admin-sidebar">
      <Link href="/" className="admin-brand"><span className="admin-brand-mark">Z</span><span>ZOE FAMILY HUB<small>ADMINISTRATION</small></span></Link>
      <p className="admin-nav-label">WORKSPACE</p>
      <a className="admin-nav-item active" href="#overview">Overview</a>
      <Link className="admin-nav-item" href="/admin/applications">Applications</Link>
      <Link className="admin-nav-item" href="/admin/enquiries">Contact enquiries</Link>
      <Link className="admin-nav-item" href="/admin/programmes">Institutions</Link>
      <Link className="admin-nav-item" href="/admin/publishing">Publishing</Link>
      <Link className="admin-nav-item" href="/admin/lecturers">Lecturers</Link>
      <Link className="admin-nav-item" href="/admin/announcements">Announcements</Link>
      <Link className="admin-nav-item" href="/admin/content">Website content</Link>
      <Link className="admin-nav-item" href="/admin/branding">Logo & branding</Link>
      <div className="admin-sidebar-bottom"><span className="admin-status-dot" /> Secure administrator session<br/><small>Authorised access</small></div>
    </aside>
    <section className="admin-main">
      <header className="admin-topbar">
        <div><span className="admin-kicker">ZOE FAMILY HUB</span><h1>Admin workspace</h1></div>
        <div className="admin-top-actions"><button className="admin-view-site" onClick={() => void load()}>Refresh data</button><button className="admin-view-site" onClick={() => void signOut()}>Sign out</button><Link className="admin-view-site" href="/">View website ↗</Link></div>
      </header>
      {error && <div className="admin-notice" role="alert"><strong>Dashboard notice</strong><span>{error}</span></div>}
      <section id="overview" className="admin-section">
        <div className="admin-section-heading"><div><span className="admin-kicker">AT A GLANCE</span><h2>Overview</h2></div><span className="admin-date">{busy ? "LOADING LIVE DATA" : "LIVE DATABASE COUNTS"}</span></div>
        <div className="admin-stats">{cards.map(card => <article className="admin-stat" key={card.label}><p>{card.label}</p><strong>{busy ? "…" : card.value ?? 0}</strong><small>{card.note}</small></article>)}</div>
      </section>
      <section id="management" className="admin-section">
        <div className="admin-section-heading"><div><span className="admin-kicker">CONTROL CENTRE</span><h2>Management areas</h2></div></div>
        <div className="admin-management-grid">{sections.map(item => <article className="admin-management-card" key={item.title}><div className="admin-card-top"><span className="admin-card-icon">{item.title.slice(0,1)}</span><span className="admin-pill">{item.status}</span></div><h3>{item.title}</h3><p>{item.detail}</p><Link href={item.href}>Open workspace ↗</Link></article>)}</div>
      </section>
      <section id="quick-links" className="admin-section admin-institutions">
        <div className="admin-section-heading"><div><span className="admin-kicker">INSTITUTIONAL STRUCTURE</span><h2>Institution status</h2></div><Link className="admin-view-site" href="/admin/programmes">Manage availability</Link></div>
        <div className="admin-institution-row"><div><b>01</b><span>ZOE EXPERIENCE SCHOOL OF LOVE AND MARRIAGE</span></div><em className="status-open">Active institution</em></div>
        <div className="admin-institution-row"><div><b>02</b><span>ZOE EXPERIENCE FELLOWSHIP</span></div><em>Coming soon</em></div>
        <div className="admin-institution-row"><div><b>03</b><span>ZOE EXPERIENCE SCHOOL OF MINISTRY</span></div><em>Coming soon</em></div>
      </section>
      <footer className="admin-footer">ZOE FAMILY HUB · SECURE ADMINISTRATION <Link href="/">Return to public website</Link></footer>
    </section>
  </main>;
}
