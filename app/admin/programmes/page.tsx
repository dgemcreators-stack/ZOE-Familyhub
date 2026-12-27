"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Institution = { id: string; institution_key: string; name: string; description: string; status: "active" | "coming_soon"; sort_order: number; updated_at: string };
const statusLabel = (status: Institution["status"]) => status === "active" ? "ACTIVE INSTITUTION" : "COMING SOON";

export default function ProgrammesPage() {
  const [items,setItems]=useState<Institution[]>([]);
  const [busy,setBusy]=useState(true);
  const [saving,setSaving]=useState("");
  const [error,setError]=useState("");
  const [notice,setNotice]=useState("");

  async function load() {
    setBusy(true); setError("");
    try {
      const r=await fetch("/api/admin/programmes",{cache:"no-store"});
      const d=await r.json();
      if(r.status===401||r.status===403){window.location.href="/admin/login";return;}
      if(!r.ok) throw new Error(d.error||"Could not load institutions.");
      setItems(d.institutions||[]);
    } catch(e) { setError(e instanceof Error?e.message:"Could not load institutions."); }
    finally { setBusy(false); }
  }
  useEffect(()=>{void load();},[]);

  function edit(id:string, field:"name"|"description"|"status", value:string) {
    setItems(current=>current.map(x=>x.id===id?{...x,[field]:value}:x));
  }
  async function save(item:Institution) {
    setSaving(item.id); setError(""); setNotice("");
    try {
      const r=await fetch("/api/admin/programmes",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:item.id,name:item.name,description:item.description,status:item.status})});
      const d=await r.json();
      if(!r.ok) throw new Error(d.error||"Could not save institution.");
      setNotice(item.name+" saved successfully.");
      await load();
    } catch(e) { setError(e instanceof Error?e.message:"Could not save institution."); }
    finally { setSaving(""); }
  }
  async function logout(){await fetch("/api/admin/logout",{method:"POST"});window.location.href="/admin/login";}

  return <main className="admin-shell">
    <aside className="admin-sidebar">
      <Link href="/" className="admin-brand"><span className="admin-brand-mark">Z</span><span>ZOE FAMILY HUB<small>ADMINISTRATION</small></span></Link>
      <p className="admin-nav-label">WORKSPACE</p>
      <Link className="admin-nav-item" href="/admin">Overview</Link>
      <Link className="admin-nav-item" href="/admin/applications">Applications</Link>
      <Link className="admin-nav-item" href="/admin/enquiries">Contact enquiries</Link>
      <Link className="admin-nav-item active" href="/admin/programmes">Institutions</Link><Link className="admin-nav-item" href="/admin/publishing">Publishing</Link><Link className="admin-nav-item" href="/admin/lecturers">Lecturers</Link>
      <Link className="admin-nav-item" href="/admin/announcements">Announcements</Link>
      <Link className="admin-nav-item" href="/admin/content">Website content</Link>
      <div className="admin-sidebar-bottom">Secure administrator session</div>
    </aside>
    <section className="admin-main">
      <header className="admin-topbar"><div><span className="admin-kicker">INSTITUTION MANAGEMENT</span><h1>Programmes</h1></div><div style={{display:"flex",gap:10,flexWrap:"wrap"}}><button className="admin-view-site" onClick={()=>void load()}>Refresh</button><button className="admin-view-site" onClick={()=>void logout()}>Sign out</button></div></header>
      <div className="admin-notice"><strong>Institution directory</strong><span>Edit each institution name, description and opening status. Open institutions can publish their own news, articles and images.</span></div>
      {error&&<div className="admin-notice" role="alert">{error}</div>}
      {notice&&<div className="admin-notice" role="status">{notice}</div>}
      <section className="admin-section">
        <div className="admin-section-heading"><div><span className="admin-kicker">THREE INSTITUTIONS</span><h2>Manage institution details</h2></div><span className="admin-pill">{items.length} institutions</span></div>
        {busy?<p>Loading institution directory…</p>:items.length===0?<div className="admin-empty-state"><h2>Institution records are not ready</h2><p>Run the programmes database setup script in Supabase, then refresh this page.</p></div>:
          <div style={{display:"grid",gap:16}}>{items.map((item,index)=><article className="admin-management-card" key={item.id}>
            <div style={{display:"flex",justifyContent:"space-between",gap:12,alignItems:"center",flexWrap:"wrap"}}><span className="admin-kicker">INSTITUTION {String(index+1).padStart(2,"0")}</span><small className={item.status==="active"?"status-open":""}>{statusLabel(item.status)}</small></div>
            <label style={{display:"grid",gap:6,marginTop:12}}>Institution name<input value={item.name} maxLength={160} onChange={e=>edit(item.id,"name",e.target.value)} /></label>
            <label style={{display:"grid",gap:6,marginTop:12}}>Public description<textarea rows={3} maxLength={1200} value={item.description} onChange={e=>edit(item.id,"description",e.target.value)} /></label>
            <label style={{display:"grid",gap:6,marginTop:12}}>Availability<select value={item.status} onChange={e=>edit(item.id,"status",e.target.value)}><option value="active">Open / Active</option><option value="coming_soon">Coming soon / Closed</option></select></label>
            <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap",marginTop:16}}><button className="admin-view-site" disabled={saving===item.id||!item.name.trim()} onClick={()=>void save(item)}>{saving===item.id?"Saving…":"Save changes"}</button><Link className="admin-view-site" href={item.institution_key==="zesolam"?"/zesolam":item.institution_key==="fellowship"?"/fellowship":"/ministry"}>View public page ↗</Link></div>
          </article>)}</div>}
      </section>
      <footer className="admin-footer">ZOE FAMILY HUB · SECURE ADMINISTRATION <Link href="/">Return to public website</Link></footer>
    </section>
  </main>;
}
