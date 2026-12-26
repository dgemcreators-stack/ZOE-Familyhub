import Link from "next/link";
import PageShell from "../../components/PageShell";

export default function ZesolamPage() {
  return <PageShell><main><section className="page-hero"><div className="container"><div className="eyebrow">Institution 01</div><h1>Zoe Experience School of Love and Marriage</h1><p>A learning environment focused on relationships, marriage, family development and the values that help build healthy homes.</p><div className="hero-actions"><Link className="button-gold" href="/contact">Enquire about programmes</Link></div></div></section>
    <section className="section"><div className="container content-copy"><h2>About the School</h2><p>ZESOLAM is one of the three expressions of ZOE FAMILY HUB. Its focus is learning and development in the areas of love, relationships, marriage and family life.</p><h2>Learning journey</h2><p>The proposed learning framework can be organised around six stages, subject to confirmation of the School's approved academic structure:</p><ol><li>Orientation</li><li>Lectures</li><li>Retreat</li><li>Examination</li><li>Practicum</li><li>Graduation and impartation</li></ol><h2>Admissions and enquiries</h2><p>Interested learners can contact the Hub to request verified information about eligibility, programme dates, fees, application requirements and admissions availability.</p><Link className="button-gold" href="/contact">Make an enquiry</Link></div></section>
  </main></PageShell>;
}
