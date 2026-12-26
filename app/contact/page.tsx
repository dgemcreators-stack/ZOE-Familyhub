"use client";

import PageShell from "../../components/PageShell";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return <PageShell><main><section className="page-hero"><div className="container"><div className="eyebrow">Connect with us</div><h1>Contact ZOE FAMILY HUB</h1><p>Reach out for enquiries about our institutions, programmes and activities.</p></div></section>
    <section className="section"><div className="container"><div className="contact-box"><h2 style={{fontFamily:"Georgia,serif",color:"var(--navy)",fontWeight:400}}>Send an enquiry</h2><p style={{color:"var(--muted)",lineHeight:1.7}}>This starter form is for demonstration only. It does not send or store messages yet.</p>
      {sent ? <p role="status">Thank you. The form demonstration is complete. Please use your official contact channel until online messaging is configured.</p> : <form onSubmit={e => {e.preventDefault();setSent(true);}}>
        <label htmlFor="name">Full name</label><input id="name" name="name" required placeholder="Your full name"/>
        <label htmlFor="email">Email address</label><input id="email" name="email" type="email" required placeholder="you@example.com"/>
        <label htmlFor="topic">What is your enquiry about?</label><textarea id="topic" name="topic" rows={5} required placeholder="Write your message"/>
        <button className="button-gold" style={{marginTop:22,cursor:"pointer"}} type="submit">Submit enquiry</button>
      </form>}
    </div></div></section>
  </main></PageShell>;
}
