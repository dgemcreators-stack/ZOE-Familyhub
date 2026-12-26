"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Application = {
  id: string; reference: string; full_name: string; email: string; phone: string;
  country: string; city: string | null; education: string | null; motivation: string;
  status: string; created_at: string;
};

const statuses = ["received", "reviewing", "contacted", "accepted", "declined"];

export default function ApplicationsPage() {
  const [items, setItems] = useState<Application[]>([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState("");

  async function load() {
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/admin/applications", { cache: "no-store" });
      const data = await response.json();
      if (response.status === 401 || response.status === 403) { window.location.href = "/admin/login"; return; }
      if (!response.ok) throw new Error(data.error || "Could not load applications.");
      setItems(data.applications || []);
    } catch (err) { setError(err instanceof Error ? err.message : "Could not load applications."); }
    finally { setBusy(false); }
  }

  useEffect(() => { void load(); }, []);

  async function updateStatus(id: string, status: string) {
    setSaving(id); setError("");
    try {
      const response = await fetch("/api/admin/applications", {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Update failed.");
      setItems(current => current.map(item => item.id === id ? { ...item, status } : item));
    } catch (err) { setError(err instanceof Error ? err.message : "Update failed."); }
    finally { setSaving(""); }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <Link href="/" className="admin-brand"><span className="admin-brand-mark">Z</span><span>ZOE FAMILY HUB<small>ADMINISTRATION</small></span></Link>
        <p className="admin-nav-label">WORKSPACE</p>
        <Link className="admin-nav-item" href="/admin">Overview</Link>
        <Link className="admin-nav-item active" href="/admin/applications">Applications</Link>
        <Link className="admin-nav-item" href="/admin/enquiries">Contact enquiries</Link>
        <Link className="admin-nav-item" href="/admin/programmes">Programmes</Link>
        <Link className="admin-nav-item" href="/admin/announcements">Announcements</Link>
        <Link className="admin-nav-item" href="/admin/content">Website content</Link>
        <div className="admin-sidebar-bottom">Secure administrator session</div>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar"><div><span className="admin-kicker">ADMISSIONS OFFICE</span><h1>Applications</h1></div><div style={{display:"flex",gap:10}}><button className="admin-view-site" onClick={() => void load()}>Refresh</button><button className="admin-view-site" onClick={() => void logout()}>Sign out</button></div></header>
        {error && <div className="admin-notice" role="alert">{error}</div>}
        <section className="admin-section">
          <div className="admin-section-heading"><div><span className="admin-kicker">ZESOLAM ADMISSIONS</span><h2>Application register</h2></div><span className="admin-pill">{items.length} records</span></div>
          {busy ? <p>Loading applications…</p> : items.length === 0 ? <div className="admin-empty-state"><h2>No applications received yet</h2><p>New submissions will appear here after they are received.</p><Link className="admin-view-site" href="/apply">View application form ↗</Link></div> :
            <div style={{display:"grid",gap:16}}>{items.map(item => <article key={item.id} className="admin-management-card">
              <div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}><div><span className="admin-kicker">{item.reference}</span><h3>{item.full_name}</h3><p>{item.email} · {item.phone} · {item.country}{item.city ? ", " + item.city : ""}</p></div>
              <label style={{fontSize:12}}>Status <select aria-label={"Status for " + item.reference} value={item.status} disabled={saving === item.id} onChange={e => void updateStatus(item.id, e.target.value)}>{statuses.map(status => <option key={status} value={status}>{status}</option>)}</select></label></div>
              <p><b>Education:</b> {item.education || "Not provided"}</p><p><b>Motivation:</b> {item.motivation}</p>
              <small>Submitted {new Date(item.created_at).toLocaleString()}</small>
            </article>)}</div>}
        </section>
        <footer className="admin-footer">ZOE FAMILY HUB · SECURE ADMINISTRATION <Link href="/">Return to public website</Link></footer>
      </section>
    </main>
  );
}
