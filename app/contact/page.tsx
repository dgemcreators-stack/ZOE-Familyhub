"use client";

import PageShell from "../../components/PageShell";
import { FormEvent, useState } from "react";

export default function ContactPage() {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message")
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your enquiry could not be sent.");
      setSent(true);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return <PageShell><main>
    <section className="page-hero"><div className="container"><div className="eyebrow">Connect with us</div><h1>Contact ZOE FAMILY HUB</h1><p>Reach out for enquiries about our institutions, programmes and activities.</p></div></section>
    <section className="section"><div className="container"><div className="contact-box">
      <h2 style={{fontFamily:"Georgia,serif",color:"var(--navy)",fontWeight:400}}>Send an enquiry</h2>
      <p style={{color:"var(--muted)",lineHeight:1.7}}>Complete the form below and your message will be sent to the ZOE FAMILY HUB enquiry register.</p>
      {sent ? <div role="status"><p>Thank you. Your enquiry has been received successfully.</p><button className="button-gold" type="button" onClick={()=>setSent(false)}>Send another enquiry</button></div> : <form onSubmit={submit}>
        <label htmlFor="name">Full name *</label><input id="name" name="name" required maxLength={120} placeholder="Your full name"/>
        <label htmlFor="email">Email address *</label><input id="email" name="email" type="email" required maxLength={254} placeholder="you@example.com"/>
        <label htmlFor="message">Your message *</label><textarea id="message" name="message" rows={5} required minLength={10} maxLength={3000} placeholder="Write your message"/>
        <p style={{fontSize:12,color:"var(--muted)",lineHeight:1.6}}>Please do not include passwords, payment details or other sensitive information.</p>
        {error && <p role="alert" style={{color:"#a33131"}}>{error}</p>}
        <button className="button-gold" style={{marginTop:22,cursor:busy?"wait":"pointer",opacity:busy?.65:1}} type="submit" disabled={busy}>{busy?"Sending…":"Submit enquiry"}</button>
      </form>}
    </div></div></section>
  </main></PageShell>;
}
