"use client";

import Link from "next/link";
import { ChangeEvent, useEffect, useMemo, useState } from "react";

type CropMode = "fit" | "square" | "landscape" | "wide";
const RATIO: Record<CropMode, number | null> = { fit: null, square: 1, landscape: 1.5, wide: 3 };

export default function BrandingPage() {
  const [logoUrl, setLogoUrl] = useState("");
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [logoScale, setLogoScale] = useState(1);
  const [source, setSource] = useState("");
  const [sourceName, setSourceName] = useState("logo");
  const [mode, setMode] = useState<CropMode>("fit");
  const [zoom, setZoom] = useState(1);
  const [horizontal, setHorizontal] = useState(50);
  const [vertical, setVertical] = useState(50);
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
        setLogoUrl(data.logoUrl || ""); setOffsetX(data.offsetX ?? 0); setOffsetY(data.offsetY ?? 0); setLogoScale(data.scale ?? 1);
      } catch (err) { setError(err instanceof Error ? err.message : "Could not load logo settings."); }
      finally { setBusy(false); }
    })();
  }, []);

  const image = useMemo(() => {
    if (!source) return null;
    return new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("The selected image could not be opened."));
      img.src = source;
    });
  }, [source]);

  async function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setError(""); setNotice("");
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) { setError("Please choose a PNG, JPG or WebP logo."); event.target.value = ""; return; }
    if (file.size > 12 * 1024 * 1024) { setError("The original image must be 12 MB or smaller."); event.target.value = ""; return; }
    const nextUrl = URL.createObjectURL(file);
    setSource(current => { if (current) URL.revokeObjectURL(current); return nextUrl; });
    setSourceName(file.name.replace(/\.[^.]+$/, "") || "logo");
    setMode("fit"); setZoom(1); setHorizontal(50); setVertical(50);
    setNotice("Adjust the preview below. Choose Fit original to preserve the complete logo, or select a crop shape.");
  }

  async function makePreparedFile(): Promise<File> {
    if (!image) throw new Error("Choose a logo image first.");
    const img = await image;
    const ratio = RATIO[mode];
    let width: number, height: number;
    if (ratio === null) {
      const scale = Math.min(1, 2400 / img.naturalWidth, 1600 / img.naturalHeight);
      width = Math.max(1, Math.round(img.naturalWidth * scale));
      height = Math.max(1, Math.round(img.naturalHeight * scale));
    } else {
      width = 1800;
      height = Math.round(width / ratio);
    }
    const canvas = document.createElement("canvas");
    canvas.width = width; canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Your browser could not prepare the logo.");
    ctx.clearRect(0, 0, width, height);
    if (ratio === null && zoom === 1) {
      const scale = Math.min(width / img.naturalWidth, height / img.naturalHeight);
      const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;
      ctx.drawImage(img, (width - dw) / 2, (height - dh) / 2, dw, dh);
    } else {
      const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight) * zoom;
      const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;
      const dx = (width - dw) * (horizontal / 100);
      const dy = (height - dh) * (vertical / 100);
      ctx.drawImage(img, dx, dy, dw, dh);
    }
    const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob(value => value ? resolve(value) : reject(new Error("Could not prepare the cropped image.")), "image/png"));
    return new File([blob], sourceName + "-website-logo.png", { type: "image/png" });
  }

  async function uploadAndSave() {
    if (!source) { setError("Choose a logo image first."); return; }
    setUploading(true); setSaving(true); setError(""); setNotice("");
    try {
      const prepared = await makePreparedFile();
      const form = new FormData(); form.append("file", prepared);
      const uploadResponse = await fetch("/api/admin/upload", { method: "POST", body: form });
      const uploaded = await uploadResponse.json();
      if (!uploadResponse.ok) throw new Error(uploaded.error || "Logo upload failed.");
      const saveResponse = await fetch("/api/admin/branding", {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ logoUrl: uploaded.url, offsetX, offsetY, scale: logoScale })
      });
      const saved = await saveResponse.json();
      if (!saveResponse.ok) throw new Error(saved.error || "The image uploaded, but the site-wide logo setting could not be saved.");
      setLogoUrl(saved.logoUrl || uploaded.url);
      setSource(current => { if (current) URL.revokeObjectURL(current); return ""; });
      setNotice("Your prepared logo is saved and applied to the shared website header and footer.");
    } catch (err) { setError(err instanceof Error ? err.message : "Logo could not be saved."); }
    finally { setUploading(false); setSaving(false); }
  }

  async function savePosition() {
    setSaving(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/admin/branding", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ offsetX, offsetY, scale: logoScale }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save logo position.");
      setNotice("Logo size and position saved and applied to the website header and footer.");
    } catch (err) { setError(err instanceof Error ? err.message : "Could not save logo position."); }
    finally { setSaving(false); }
  }

  async function removeLogo() {
    setSaving(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/admin/branding", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ logoUrl: "" }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not remove the logo.");
      setLogoUrl(""); setNotice("Custom logo removed. The standard Z mark is now displayed.");
    } catch (err) { setError(err instanceof Error ? err.message : "Could not remove the logo."); }
    finally { setSaving(false); }
  }

  const ratio = RATIO[mode];
  const cropStyle = ratio === null
    ? { aspectRatio: "16 / 7", objectFit: "contain" as const, objectPosition: "center" }
    : { aspectRatio: ratio.toString(), objectFit: "cover" as const, objectPosition: horizontal + "% " + vertical + "%", transform: "scale(" + zoom + ")" };

  return <main className="admin-shell">
    <aside className="admin-sidebar">
      <Link href="/" className="admin-brand"><span className="admin-brand-mark">Z</span><span>ZOE FAMILY HUB<small>ADMINISTRATION</small></span></Link>
      <p className="admin-nav-label">WORKSPACE</p>
      <Link className="admin-nav-item" href="/admin">Overview</Link><Link className="admin-nav-item" href="/admin/applications">Applications</Link>
      <Link className="admin-nav-item" href="/admin/enquiries">Contact enquiries</Link><Link className="admin-nav-item" href="/admin/programmes">Institutions</Link>
      <Link className="admin-nav-item" href="/admin/publishing">Publishing</Link><Link className="admin-nav-item" href="/admin/lecturers">Lecturers</Link>
      <Link className="admin-nav-item" href="/admin/announcements">Announcements</Link><Link className="admin-nav-item" href="/admin/content">Website content</Link>
      <Link className="admin-nav-item active" href="/admin/branding">Logo & branding</Link><div className="admin-sidebar-bottom">Secure administrator session</div>
    </aside>
    <section className="admin-main">
      <header className="admin-topbar"><div><span className="admin-kicker">SITE-WIDE BRAND CONTROL</span><h1>Logo & branding</h1></div><Link className="admin-view-site" href="/">View website ↗</Link></header>
      <div className="admin-notice"><strong>One logo, everywhere</strong><span>Prepare your logo once. The saved version is shared by the website header and footer and automatically scales for desktop and mobile.</span></div>
      {error && <div className="admin-notice" role="alert">{error}</div>}{notice && <div className="admin-notice" role="status">{notice}</div>}
      <section className="admin-section">
        <div className="admin-section-heading"><div><span className="admin-kicker">BRAND ASSET STUDIO</span><h2>Upload, crop & fit your logo</h2></div></div>
        <div className="admin-management-card branding-manager">\n          <section className="logo-position-panel">\n            <div><span className="admin-kicker">FINE POSITIONING</span><h3>Adjust the uploaded logo</h3><p className="branding-help">Use the arrows to move the logo, and use the size slider to make the original uploaded artwork larger or smaller. Preview your changes, then save them without uploading again.</p></div>\n            <div className="logo-size-control"><label htmlFor="saved-logo-scale">Logo size <strong>{Math.round(logoScale * 100)}%</strong></label><input id="saved-logo-scale" type="range" min="50" max="250" step="5" value={Math.round(logoScale * 100)} disabled={!logoUrl || busy || saving} onChange={e=>setLogoScale(Number(e.target.value)/100)} /><div className="logo-size-presets"><button type="button" disabled={!logoUrl || saving} onClick={()=>setLogoScale(1)}>Original size</button><button type="button" disabled={!logoUrl || saving} onClick={()=>setLogoScale(1.25)}>125%</button><button type="button" disabled={!logoUrl || saving} onClick={()=>setLogoScale(1.5)}>150%</button><button type="button" disabled={!logoUrl || saving} onClick={()=>setLogoScale(2)}>200%</button></div></div>
            <div className="logo-position-controls" aria-label="Move logo position">\n              <button type="button" aria-label="Move logo up" disabled={!logoUrl || busy || saving} onClick={()=>setOffsetY(v=>Math.max(-40,v-2))}>↑</button>\n              <div><button type="button" aria-label="Move logo left" disabled={!logoUrl || busy || saving} onClick={()=>setOffsetX(v=>Math.max(-40,v-2))}>←</button><span>{offsetX}px, {offsetY}px</span><button type="button" aria-label="Move logo right" disabled={!logoUrl || busy || saving} onClick={()=>setOffsetX(v=>Math.min(40,v+2))}>→</button></div>\n              <button type="button" aria-label="Move logo down" disabled={!logoUrl || busy || saving} onClick={()=>setOffsetY(v=>Math.min(40,v+2))}>↓</button>\n            </div>\n            <div className="logo-position-actions"><button type="button" className="logo-reset" disabled={!logoUrl || saving || (offsetX===0 && offsetY===0 && logoScale===1)} onClick={()=>{setOffsetX(0);setOffsetY(0);setLogoScale(1);}}>Reset adjustments</button><button type="button" className="admin-view-site" disabled={!logoUrl || saving || busy} onClick={()=>void savePosition()}>{saving?"Saving…":"Save size & position"}</button></div>\n          </section>
          <p className="branding-help">Upload a high-resolution PNG, JPG or WebP. Use the editor to preserve the complete image or crop it into a clean shape. The website uses contain-fit sizing so your final logo stays proportional and never gets stretched.</p>
          <label className="branding-upload-label">Choose logo image<input type="file" accept="image/png,image/jpeg,image/webp" onChange={chooseFile}/><small>PNG, JPG or WebP · maximum 12 MB</small></label>
          {source && <>
            <div className="logo-editor">
              <div className="logo-editor-heading"><div><span className="admin-kicker">01 / PREPARE YOUR ARTWORK</span><h3>Crop & composition</h3></div><button type="button" className="logo-reset" onClick={()=>{setMode("fit");setZoom(1);setHorizontal(50);setVertical(50);}}>Reset adjustments</button></div>
              <div className="logo-crop-tabs" role="group" aria-label="Logo crop shape">
                {(["fit","square","landscape","wide"] as CropMode[]).map(item=><button type="button" key={item} className={mode===item?"selected":""} onClick={()=>{setMode(item);setZoom(1);setHorizontal(50);setVertical(50);}}>{item==="fit"?"Fit original":item==="square"?"Square 1:1":item==="landscape"?"Landscape 3:2":"Wide 3:1"}</button>)}
              </div>
              <p className="branding-help">{mode==="fit"?"Entire original artwork is preserved with transparent space where needed.":mode==="square"?"Square crop for a compact emblem or symbol.":mode==="landscape"?"Balanced horizontal crop for a compact logo lockup.":"Wide crop for a horizontal wordmark."}</p>
              <div className="logo-crop-stage" style={{aspectRatio:ratio===null?"16 / 7":ratio.toString()}}>
                <img src={source} alt="Logo crop preview" style={cropStyle}/>
                <span className="logo-safe-guide" aria-hidden="true"></span>
              </div>
              <div className="logo-controls">
                <label>Zoom <output>{zoom.toFixed(2)}×</output><input type="range" min="1" max="3" step=".01" value={zoom} disabled={mode==="fit"} onChange={e=>setZoom(Number(e.target.value))}/></label>
                {mode!=="fit" && <>
                  <label>Horizontal position <output>{horizontal}%</output><input type="range" min="0" max="100" value={horizontal} onChange={e=>setHorizontal(Number(e.target.value))}/></label>
                  <label>Vertical position <output>{vertical}%</output><input type="range" min="0" max="100" value={vertical} onChange={e=>setVertical(Number(e.target.value))}/></label>
                </>}
              </div>
              <div className="logo-output-preview">
                <span className="admin-kicker">02 / LIVE WEBSITE SIZE PREVIEW</span>
                <div className="logo-preview-header"><span>HEADER</span><div style={{width:ratio===null?"150px":Math.min(150,48*(ratio||1))+"px"}}><img src={source} alt="Header size preview" style={{width:"100%",height:"100%",objectFit:mode==="fit"?"contain":"cover",objectPosition:horizontal+"% "+vertical+"%",transform:"translate("+offsetX+"px,"+offsetY+"px) scale("+zoom*logoScale+")",transformOrigin:"left center"}}/></div><b>ZOE FAMILY HUB</b></div>
                <div className="logo-preview-footer"><span>FOOTER</span><div style={{width:ratio===null?"150px":Math.min(150,48*(ratio||1))+"px"}}><img src={source} alt="Footer size preview" style={{width:"100%",height:"100%",objectFit:mode==="fit"?"contain":"cover",objectPosition:horizontal+"% "+vertical+"%",transform:"translate("+offsetX+"px,"+offsetY+"px) scale("+zoom*logoScale+")",transformOrigin:"left center"}}/></div></div>
              </div>
              <button className="admin-view-site logo-save-button" disabled={saving||uploading} onClick={()=>void uploadAndSave()}>{uploading||saving?"Preparing and saving…":"Prepare logo & apply across website"}</button>
            </div>
          </>}
          {!source && <div className="branding-preview" aria-label="Current website logo preview">{busy?<span>Loading current logo…</span>:logoUrl?<img src={logoUrl} alt="Current ZOE FAMILY HUB logo" style={{transform:`translate(${offsetX}px, ${offsetY}px) scale(${logoScale})`,transformOrigin:"center center"}}/>:<span className="branding-fallback-mark">Z</span>}</div>}
          {logoUrl && <button className="admin-view-site" disabled={saving} onClick={()=>void removeLogo()}>Restore standard Z mark</button>}
          <p className="branding-help">Professional tip: use a transparent PNG for the sharpest result on the dark navy header and footer. A horizontal logo generally works best for the website navigation.</p>
        </div>
      </section>
      <footer className="admin-footer">ZOE FAMILY HUB · SECURE ADMINISTRATION <Link href="/admin">Back to dashboard</Link></footer>
    </section>
  </main>;
}
