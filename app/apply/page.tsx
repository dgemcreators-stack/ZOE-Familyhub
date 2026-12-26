"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import PageShell from "../../components/PageShell";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  education: string;
  motivation: string;
};

const initial: FormState = {
  fullName: "", email: "", phone: "", country: "", city: "", education: "", motivation: ""
};

export default function ApplyPage() {
  const [form, setForm] = useState<FormState>(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  function update(field: keyof FormState, value: string) {
    setForm(current => ({ ...current, [field]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your application could not be submitted.");
      setReference(result.reference);
      setForm(initial);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return <PageShell><main>
    <section className="page-hero"><div className="container"><div className="eyebrow">ZESOLAM · Admissions</div><h1>Application Form</h1><p>Submit an enquiry/application of interest for Zoe Experience School of Love and Marriage. Submission does not guarantee admission.</p></div></section>
    <section className="section"><div className="container">
      <div className="contact-box">
        {reference ? <div role="status"><span className="eyebrow">Submission received</span><h2 style={{fontFamily:"Georgia,serif",color:"var(--navy)"}}>Thank you for your interest.</h2><p>Your reference number is:</p><p style={{fontSize:22,fontWeight:700,color:"var(--navy)"}}>{reference}</p><p>Please keep this reference for your records. The school will need to confirm the next steps through its official contact channel.</p><Link className="button-gold" href="/zesolam">Return to ZESOLAM</Link></div> : <>
          <h2 style={{fontFamily:"Georgia,serif",color:"var(--navy)",fontWeight:400}}>Applicant information</h2>
          <p style={{color:"var(--muted)",lineHeight:1.7}}>Please provide accurate contact details. Only the information needed to respond to your enquiry is requested.</p>
          <form onSubmit={submit}>
            <label htmlFor="fullName">Full name *</label><input id="fullName" required maxLength={120} value={form.fullName} onChange={e=>update("fullName",e.target.value)} placeholder="Your full name"/>
            <label htmlFor="email">Email address *</label><input id="email" type="email" required maxLength={254} value={form.email} onChange={e=>update("email",e.target.value)} placeholder="you@example.com"/>
            <label htmlFor="phone">Phone / WhatsApp *</label><input id="phone" type="tel" required maxLength={30} value={form.phone} onChange={e=>update("phone",e.target.value)} placeholder="Include your country code"/>
            <label htmlFor="country">Country *</label><input id="country" required maxLength={80} value={form.country} onChange={e=>update("country",e.target.value)} placeholder="Country"/>
            <label htmlFor="city">City / State</label><input id="city" maxLength={120} value={form.city} onChange={e=>update("city",e.target.value)} placeholder="City or state"/>
            <label htmlFor="education">Educational background</label><textarea id="education" rows={3} maxLength={1000} value={form.education} onChange={e=>update("education",e.target.value)} placeholder="Optional"/>
            <label htmlFor="motivation">Why are you interested in ZESOLAM? *</label><textarea id="motivation" rows={5} required minLength={10} maxLength={2000} value={form.motivation} onChange={e=>update("motivation",e.target.value)} placeholder="Tell us briefly what you hope to learn."/>
            <p style={{fontSize:12,color:"var(--muted)",lineHeight:1.6}}>By submitting, you agree that the school may use these details to respond to this application enquiry. Please do not include private or sensitive information.</p>
            {error && <p role="alert" style={{color:"#a33131"}}>{error}</p>}
            <button className="button-gold" type="submit" disabled={busy} style={{marginTop:12,cursor:busy?"wait":"pointer",opacity:busy?.65:1}}>{busy?"Submitting…":"Submit application"}</button>
          </form>
        </>}
      </div>
    </div></section>
  </main></PageShell>;
}
