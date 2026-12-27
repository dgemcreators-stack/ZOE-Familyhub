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
    <section className="page-hero"><div className="container"><div className="eyebrow">ZESOLAM · Batch 6 · 2027</div><h1>Registration Enquiry</h1><p>Register your interest in the Zoe Experience School of Love and Marriage. The School will contact you with the official registration requirements and next steps. Submitting this form does not by itself confirm admission.</p></div></section>
    <section className="section"><div className="container apply-layout">
      <aside className="apply-programme">
        <div className="eyebrow">Current intake information</div><h2>Batch 6 · 2027</h2>
        <dl>
          <div><dt>Registration</dt><dd>Open</dd></div>
          <div><dt>Commencement</dt><dd>15 February 2027</dd></div>
          <div><dt>Duration</dt><dd>4 months</dd></div>
          <div><dt>Class days</dt><dd>Mondays and Tuesdays</dd></div>
          <div><dt>Class time</dt><dd>6:00 PM – 8:00 PM</dd></div>
          <div><dt>Venue</dt><dd>Trinity Salvation Church, 77 Weather Head, Sabon Gari, Kano State</dd></div>
          <div><dt>Lead lecturers</dt><dd>Pastor and Mrs. Emmanuel Onuh</dd></div>
        </dl>
        <p className="apply-phone">Enquiries: <a href="tel:+2348074876161">+234 807 487 6161</a> · <a href="tel:+2349016761775">+234 901 676 1775</a></p>
      </aside>
      <div className="contact-box apply-form">
        {reference ? <div role="status"><span className="eyebrow">Submission received</span><h2>Thank you for your interest.</h2><p>Your reference number is:</p><p className="application-reference">{reference}</p><p>Please keep this reference for your records. The School will confirm the next steps through its official contact channel.</p><Link className="button-gold" href="/zesolam">Return to ZESOLAM</Link></div> : <>
          <div className="eyebrow">Official registration enquiry</div><h2>Applicant information</h2>
          <p>Please provide accurate contact details. The information requested below will be used to respond to your ZESOLAM Batch 6 enquiry.</p>
          <form onSubmit={submit}>
            <label htmlFor="fullName">Full name *</label><input id="fullName" required maxLength={120} autoComplete="name" value={form.fullName} onChange={e=>update("fullName",e.target.value)} placeholder="Your full name"/>
            <label htmlFor="email">Email address *</label><input id="email" type="email" required maxLength={254} autoComplete="email" value={form.email} onChange={e=>update("email",e.target.value)} placeholder="you@example.com"/>
            <label htmlFor="phone">Phone / WhatsApp *</label><input id="phone" type="tel" required maxLength={30} autoComplete="tel" value={form.phone} onChange={e=>update("phone",e.target.value)} placeholder="Include your country code"/>
            <label htmlFor="country">Country *</label><input id="country" required maxLength={80} autoComplete="country-name" value={form.country} onChange={e=>update("country",e.target.value)} placeholder="Country"/>
            <label htmlFor="city">City / State</label><input id="city" maxLength={120} autoComplete="address-level2" value={form.city} onChange={e=>update("city",e.target.value)} placeholder="City or state"/>
            <label htmlFor="education">Educational background</label><textarea id="education" rows={3} maxLength={1000} value={form.education} onChange={e=>update("education",e.target.value)} placeholder="Your educational background (optional)"/>
            <label htmlFor="motivation">What would you like the School to know about your interest? *</label><textarea id="motivation" rows={5} required minLength={10} maxLength={2000} value={form.motivation} onChange={e=>update("motivation",e.target.value)} placeholder="Briefly tell us why you are interested in the programme."/>
            <p className="apply-privacy">By submitting, you agree that the School may use these details to respond to this registration enquiry. Please do not include private or sensitive information. Fees and final admission requirements will be provided by the School.</p>
            {error && <p role="alert" className="apply-error">{error}</p>}
            <button className="button-gold" type="submit" disabled={busy}>{busy?"Submitting…":"Submit registration enquiry"}</button>
          </form>
        </>}
      </div>
    </div></section>
  </main></PageShell>;
}