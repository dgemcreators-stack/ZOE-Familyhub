import Link from "next/link";
import PageShell from "../../components/PageShell";

export default function FellowshipPage() {
  return <PageShell><main>
    <section className="page-hero"><div className="container"><div className="eyebrow">Institution 02 · Coming soon</div><h1>ZOE EXPERIENCE FELLOWSHIP</h1><p>Our fellowship community is coming soon. Updates about gatherings, activities and participation will be shared here.</p></div></section>
    <section className="section"><div className="container content-copy"><span style={{display:"inline-block",padding:"8px 12px",background:"#eee8dc",color:"#8b6b38",fontSize:11,fontWeight:700,letterSpacing:".14em"}}>COMING SOON</span><h2 style={{marginTop:24}}>A community to connect, grow and belong.</h2><p>ZOE EXPERIENCE FELLOWSHIP is part of the vision of ZOE FAMILY HUB. This section of the website is being prepared. Details about fellowship gatherings, events and ways to participate will be announced when available.</p><p>For general enquiries, please contact the Hub.</p><Link className="button-gold" href="/contact">Contact the Hub</Link></div></section>
  </main></PageShell>;
}
