"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Application = {
  id: string; reference: string; full_name: string; email: string; phone: string;
  country: string; city: string | null; education: string | null; motivation: string;
  status: string; created_at: string;
};

const statuses = ["received", "reviewing", "contacted", "accepted", "declined"];
const csvCell = (value: unknown) => '"' + String(value ?? "").replace(/"/g, '""') + '"';

export default function ApplicationsPage() {
  const [items, setItems] = useState<Application[]>([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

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

  const filteredItems = useMemo(() => {
    const term = search.trim().toLowerCase();
    return items.filter(item => {
      const matchesStatus = filter === "all" || item.status === filter;
      const matchesSearch = !term || [item.reference, item.full_name, item.email, item.phone, item.country, item.city].some(value => String(value || "").toLowerCase().includes(term));
      return matchesStatus && matchesSearch;
    });
  }, [items, search, filter]);

  function exportCsv() {
    const headers = ["Reference", "Full name", "Email", "Phone", "Country", "City", "Education", "Motivation", "Status", "Submitted"];
    const rows = filteredItems.map(item => [item.reference, item.full_name, item.email, item.phone, item.country, item.city, item.education, item.motivation, item.status, item.created_at]);
    const csv = [headers, ...rows].map(row => row.map(csvCell).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\\uFEFF", csv], { type: "text/csv;charset=utf-8;" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "zoe-applications-" + new Date().toISOString().slice(0, 10) + ".csv";
    document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url);
  }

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
        <Link className="admin-nav-item" href="/admin/programmes">Institutions</Link><Link className="admin-nav-item" href="/admin/publishing">Publishing</Link><Link className="admin-nav-item" href="/admin/lecturers">Lecturers</Link>
        <Link className="admin-nav-item" href="/admin/announcements">Announcements</Link>
        <Link className="admin-nav-item" href="/admin/content">Website content</Link>
        <div className="admin-sidebar-bottom">Secure administrator session</div>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar"><div><span className="admin-kicker">ADMISSIONS OFFICE</span><h1>Applications</h1></div><div style={{display:"flex",gap:10,flexWrap:"wrap"}}><button className="admin-view-site" onClick={() => void load()}>Refresh</button><button className="admin-view-site" onClick={exportCsv} disabled={!filteredItems.length}>Export CSV</button><button className="admin-view-site" onClick={() => void logout()}>Sign out</button></div></header>
        {error && <div className="admin-notice" role="alert">{error}</div>}
        <section className="admin-section">
          <div className="admin-section-heading"><div><span className="admin-kicker">ZESOLAM ADMISSIONS</span><h2>Application register</h2></div><span className="admin-pill">{filteredItems.length} of {items.length} records</span></div>
          <div className="admin-filter-row">
            <label className="admin-filter-search">Search applicants<input value={search} onChange={e => setSearch(e.target.value)} placeholder="Name, reference, email, phone or country"/></label>
            <label className="admin-filter-status">Filter by status<select value={filter} onChange={e => setFilter(e.target.value)}><option value="all">All statuses</option>{statuses.map(status => <option key={status} value={status}>{status}</option>)}</select></label>
          </div>
          {busy ? <p>Loading applications…</p> : items.length === 0 ? <div className="admin-empty-state"><h2>No applications received yet</h2><p>New submissions will appear here after they are received.</p><Link className="admin-view-site" href="/apply">View application form ↗</Link></div> : filteredItems.length === 0 ? <div className="admin-empty-state"><h2>No matching applications</h2><p>Try a different search term or status filter.</p><button className="admin-view-site" onClick={() => {setSearch("");setFilter("all");}}>Clear filters</button></div> :
            <div style={{display:"grid",gap:16}}>{filteredItems.map(item => <article key={item.id} className="admin-management-card">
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
