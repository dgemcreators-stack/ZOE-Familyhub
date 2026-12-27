"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Enquiry = { id: string; full_name: string; email: string; message: string; status: string; created_at: string };

export default function EnquiriesPage() {
  const [items, setItems] = useState<Enquiry[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);

  async function load() {
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/admin/enquiries", { cache: "no-store" });
      const data = await response.json();
      if (response.status === 401 || response.status === 403) { window.location.href = "/admin/login"; return; }
      if (!response.ok) throw new Error(data.error || "Could not load enquiries.");
      setItems(data.enquiries || []);
    } catch (err) { setError(err instanceof Error ? err.message : "Could not load enquiries."); }
    finally { setBusy(false); }
  }

  useEffect(() => { void load(); }, []);

  async function update(id: string, status: string) {
    const response = await fetch("/api/admin/enquiries", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
    const data = await response.json();
    if (!response.ok) { setError(data.error || "Update failed."); return; }
    setItems(current => current.map(item => item.id === id ? { ...item, status } : item));
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  return <main className="admin-shell">
    <aside className="admin-sidebar">
      <Link href="/" className="admin-brand"><span className="admin-brand-mark">Z</span><span>ZOE FAMILY HUB<small>ADMINISTRATION</small></span></Link>
      <p className="admin-nav-label">WORKSPACE</p>
      <Link className="admin-nav-item" href="/admin">Overview</Link>
      <Link className="admin-nav-item" href="/admin/applications">Applications</Link>
      <Link className="admin-nav-item active" href="/admin/enquiries">Contact enquiries</Link>
      <Link className="admin-nav-item" href="/admin/programmes">Institutions</Link><Link className="admin-nav-item" href="/admin/publishing">Publishing</Link><Link className="admin-nav-item" href="/admin/lecturers">Lecturers</Link>
      <Link className="admin-nav-item" href="/admin/announcements">Announcements</Link>
      <Link className="admin-nav-item" href="/admin/content">Website content</Link>
      <div className="admin-sidebar-bottom">Secure administrator session</div>
    </aside>
    <section className="admin-main">
      <header className="admin-topbar"><div><span className="admin-kicker">COMMUNICATIONS</span><h1>Contact enquiries</h1></div><div style={{display:"flex",gap:10}}><button className="admin-view-site" onClick={() => void load()}>Refresh</button><button className="admin-view-site" onClick={() => void logout()}>Sign out</button></div></header>
      {error && <div className="admin-notice" role="alert">{error}</div>}
      <section className="admin-section"><div className="admin-section-heading"><div><span className="admin-kicker">INBOX</span><h2>Website messages</h2></div><span className="admin-pill">{items.length} messages</span></div>
        {busy ? <p>Loading enquiries…</p> : items.length === 0 ? <div className="admin-empty-state"><h2>No enquiries received yet</h2><p>Messages submitted through the contact page will appear here.</p></div> :
          <div style={{display:"grid",gap:14}}>{items.map(item => <article className="admin-management-card" key={item.id}>
            <div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}><div><h3>{item.full_name}</h3><p>{item.email}</p></div>
              <label style={{fontSize:12}}>Status <select aria-label={"Status for " + item.full_name} value={item.status} onChange={e => void update(item.id, e.target.value)}>{["new","read","replied","closed"].map(s => <option key={s} value={s}>{s}</option>)}</select></label></div>
            <p>{item.message}</p><small>{new Date(item.created_at).toLocaleString()}</small>
          </article>)}</div>}
      </section>
      <footer className="admin-footer">ZOE FAMILY HUB · SECURE ADMINISTRATION <Link href="/">Return to public website</Link></footer>
    </section>
  </main>;
}
