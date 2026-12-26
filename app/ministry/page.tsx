import Link from "next/link";
import PageShell from "../../components/PageShell";

export default function MinistryPage() {
  return <PageShell><main>
    <section className="page-hero"><div className="container"><div className="eyebrow">Institution 03 · Coming soon</div><h1>ZOE EXPERIENCE SCHOOL OF MINISTRY</h1><p>The School of Ministry is coming soon. Information about its programmes and learning opportunities will be published here.</p></div></section>
    <section className="section"><div className="container content-copy"><span style={{display:"inline-block",padding:"8px 12px",background:"#eee8dc",color:"#8b6b38",fontSize:11,fontWeight:700,letterSpacing:".14em"}}>COMING SOON</span><h2 style={{marginTop:24}}>Preparing people for growth and purposeful service.</h2><p>ZOE EXPERIENCE SCHOOL OF MINISTRY is one of the three institutions within ZOE FAMILY HUB. This website section is currently being prepared. Confirmed programme information, admission details and announcements will appear here when available.</p><p>For general enquiries, please contact the Hub.</p><Link className="button-gold" href="/contact">Contact the Hub</Link></div></section>
  </main></PageShell>;
}
