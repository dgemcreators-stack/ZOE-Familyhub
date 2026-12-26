import Link from "next/link";
import PageShell from "../../components/PageShell";

export default function MinistryPage() {
  return <PageShell><main><section className="page-hero"><div className="container"><div className="eyebrow">Institution 02</div><h1>Zoe Experience School of Ministry</h1><p>A place for spiritual formation, ministry learning, leadership development and purposeful service.</p></div></section>
    <section className="section"><div className="container content-copy"><h2>About the School</h2><p>The Zoe Experience School of Ministry is an expression of ZOE FAMILY HUB dedicated to learning, character formation and equipping people for responsible service.</p><h2>Areas of development</h2><ul><li>Spiritual growth and personal formation.</li><li>Biblical and ministry learning.</li><li>Leadership, communication and service.</li><li>Practical development for community impact.</li></ul><h2>Programmes and admissions</h2><p>Programme names, entry requirements, schedules and admissions dates will be published when officially confirmed. Contact the Hub for current information.</p><Link className="button-gold" href="/contact">Enquire about the School</Link></div></section>
  </main></PageShell>;
}
