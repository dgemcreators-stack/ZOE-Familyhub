import Link from "next/link";
import PageShell from "../../components/PageShell";
import { getPublicSiteContent, getContentText } from "../../lib/public-content";

export const dynamic = "force-dynamic";

export default async function ZesolamPage() {
  const site = await getPublicSiteContent();
  const intro = getContentText(site.content, "zesolam_intro", "ZOE EXPERIENCE SCHOOL OF LOVE AND MARRIAGE (ZESOLAM) is the first active institution of ZOE FAMILY HUB.");
  return <PageShell><main>
    <section className="page-hero"><div className="container"><div className="eyebrow">Institution 01 · Active institution</div><h1>ZOE EXPERIENCE SCHOOL OF LOVE AND MARRIAGE</h1><p>A learning environment focused on relationships, marriage, family development and the values that help build healthy homes.</p><div className="hero-actions"><Link className="button-gold" href="/apply">Apply / Register Interest</Link><Link className="button-outline" href="/contact">Contact the Hub</Link></div></div></section>
    <section className="section"><div className="container content-copy">
      <h2>About the School</h2><p>{intro} Its focus is learning and development in the areas of love, relationships, marriage and family life.</p>
      <h2>Learning journey</h2><p>The learning framework may include the following stages. The school should confirm the approved programme structure and schedule with applicants.</p>
      <ol><li>Orientation</li><li>Lectures</li><li>Retreat</li><li>Examination</li><li>Practicum</li><li>Graduation and impartation</li></ol>
      <h2>Admissions</h2><p>People interested in the School can submit an application of interest. Programme dates, fees, eligibility and final admission decisions will be communicated by the School through its official channels.</p>
      <div className="hero-actions"><Link className="button-gold" href="/apply">Start application</Link><Link className="button-outline" style={{color:"var(--navy)",borderColor:"var(--gold)"}} href="/admissions">Admissions information</Link></div>
    </div></section>
  </main></PageShell>;
}
