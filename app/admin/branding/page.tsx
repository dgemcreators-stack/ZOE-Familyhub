"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function BrandingPage() {
  const [logoUrl, setLogoUrl] = useState("");
  const [selectedUrl, setSelectedUrl] = useState("");
  const [busy, setBusy] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const response = await fetch("/api/admin/branding", { cache: "no-store" });
        const data = await response.json();
        if (response.status === 401 || response.status === 403) { window.location.href = "/admin/login"; return; }
        if (!response.ok) throw new Error(data.error || "Could not load logo settings.");
        setLogoUrl(data.logoUrl || "");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load logo settings.");
      } finally { setBusy(false); }
    })();
  }, []);

  async function upload(file?: File) {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) { setError("Please choose a PNG, JPG or WebP logo."); return; }
    if (file.size > 8 * 1024 * 1024) { setError("The logo must be 8 MB or smaller."); return; }
    setUploading(true); setError(""); setNotice("");
    try {
      const form = new FormData();
      form.append("file", file);
      const response = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Logo upload failed.");
      setSelectedUrl(data.url);
      setNotice("Logo uploaded. Preview it, then save to apply it across the website.");
    } catch (err) { setError(err instanceof Error ? err.message : "Logo upload failed."); }
    finally { setUploading(false); }
  }

  async function save() {
    setSaving(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/admin/branding", {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ logoUrl: selectedUrl })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save the logo.");
      setLogoUrl(data.logoUrl || "");
      setSelectedUrl("");
      setNotice("Logo saved. It is now the shared logo across the website.");
    } catch (err) { setError(err instanceof Error ? err.message : "Could not save the logo."); }
    finally { setSaving(false); }
  }

  async function removeLogo() {
    setSaving(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/admin/branding", {
        method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ logoUrl: "" })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not remove the logo.");
      setLogoUrl(""); setSelectedUrl(""); setNotice("Custom logo removed. The standard Z mark is now displayed.");
    } catch (err) { setError(err instanceof Error ? err.message : "Could not remove the logo."); }
    finally { setSaving(false); }
  }

  const preview = selectedUrl || logoUrl;
  return <main className="admin-shell">
    <aside className="admin-sidebar">
      <Link href="/" className="admin-brand"><span className="admin-brand-mark">Z</span><span>ZOE FAMILY HUB<small>ADMINISTRATION</small></span></Link>
      <p className="admin-nav-label">WORKSPACE</p>
      <Link className="admin-nav-item" href="/admin">Overview</Link>
      <Link className="admin-nav-item" href="/admin/applications">Applications</Link>
      <Link className="admin-nav-item" href="/admin/enquiries">Contact enquiries</Link>
      <Link className="admin-nav-item" href="/admin/programmes">Institutions</Link>
      <Link className="admin-nav-item" href="/admin/publishing">Publishing</Link>
      <Link className="admin-nav-item" href="/admin/lecturers">Lecturers</Link>
      <Link className="admin-nav-item" href="/admin/announcements">Announcements</Link>
      <Link className="admin-nav-item" href="/admin/content">Website content</Link>
      <Link className="admin-nav-item active" href="/admin/branding">Logo & branding</Link>
      <div className="admin-sidebar-bottom">Secure administrator session</div>
    </aside>
    <section className="admin-main">
      <header className="admin-topbar"><div><span className="admin-kicker">SITE-WIDE BRAND CONTROL</span><h1>Logo & branding</h1></div><Link className="admin-view-site" href="/">View website ↗</Link></header>
      <div className="admin-notice"><strong>One logo, everywhere</strong><span>Upload your official ZOE FAMILY HUB logo here. Saving it updates the shared header and footer logo throughout the website.</span></div>
      {error && <div className="admin-notice" role="alert">{error}</div>}
      {notice && <div className="admin-notice" role="status">{notice}</div>}
      <section className="admin-section">
        <div className="admin-section-heading"><div><span className="admin-kicker">CURRENT BRAND MARK</span><h2>Website logo</h2></div></div>
        <div className="admin-management-card branding-manager">
          <p className="branding-help">Choose a transparent PNG for the cleanest result. JPG and WebP are also supported. The site scales the logo proportionally to fit the header and footer; it will not stretch or crop your artwork.</p>
          <div className="branding-preview" aria-label="Logo preview">
            {busy ? <span>Loading current logo…</span> : preview ? <img src={preview} alt="Preview of the ZOE FAMILY HUB logo" /> : <span className="branding-fallback-mark">Z</span>}
          </div>
          <label className="branding-upload-label">Upload or replace logo
            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={e => void upload(e.target.files?.[0])} />
            <small>PNG, JPG or WebP · maximum 8 MB</small>
          </label>
          {uploading && <p>Uploading logo…</p>}
          <div className="branding-actions">
            <button className="admin-view-site" disabled={!selectedUrl || saving || uploading} onClick={() => void save()}>{saving ? "Saving…" : "Save and apply everywhere"}</button>
            <button className="admin-view-site" disabled={!logoUrl || saving || uploading} onClick={() => void removeLogo()}>Restore standard Z mark</button>
          </div>
          <p className="branding-help">Recommended source: a high-resolution logo with a transparent background and comfortable clear space around the artwork. Display size is automatically adapted for desktop, tablet and mobile.</p>
        </div>
      </section>
      <footer className="admin-footer">ZOE FAMILY HUB · SECURE ADMINISTRATION <Link href="/admin">Back to dashboard</Link></footer>
    </section>
  </main>;
}
