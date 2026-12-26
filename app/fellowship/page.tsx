import Link from "next/link";
import PageShell from "../../components/PageShell";

export default function FellowshipPage() {
  return <PageShell><main><section className="page-hero"><div className="container"><div className="eyebrow">Institution 03</div><h1>Zoe Experience Fellowship</h1><p>A community for connection, encouragement, shared learning and purposeful living.</p></div></section>
    <section className="section"><div className="container content-copy"><h2>Belong, connect and grow</h2><p>Zoe Experience Fellowship is the community expression of ZOE FAMILY HUB. It creates room for people to connect, encourage one another and grow through shared experiences.</p><h2>Community life</h2><ul><li>Fellowship gatherings and community connection.</li><li>Learning, encouragement and shared experiences.</li><li>Events and announcements from the Hub.</li><li>Opportunities to participate and serve.</li></ul><h2>Join the community</h2><p>For verified details about gatherings, activities and upcoming events, contact the Hub.</p><Link className="button-gold" href="/contact">Get in touch</Link></div></section>
  </main></PageShell>;
}
