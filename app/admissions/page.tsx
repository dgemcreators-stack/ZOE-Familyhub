import Link from "next/link";
import PageShell from "../../components/PageShell";

const steps = [
  ["01", "Make an enquiry", "Contact the Hub to confirm which institution and programme you are interested in."],
  ["02", "Receive official details", "Request the approved entry requirements, programme dates, fees and application instructions."],
  ["03", "Submit your application", "Follow the official application process and provide only the information requested."],
  ["04", "Await confirmation", "The relevant institution will communicate the next steps through its official channel."]
];

export default function AdmissionsPage() {
  return <PageShell><main>
    <section className="page-hero"><div className="container"><div className="eyebrow">Admissions & enquiries</div><h1>Begin your next step.</h1><p>Find out about learning and participation opportunities across the three expressions of ZOE FAMILY HUB.</p></div></section>
    <section className="section"><div className="container">
      <div className="section-heading"><div className="eyebrow">How to get started</div><h2>A clear path to the right information.</h2><p>Admissions requirements, fees and schedules must be confirmed directly with the relevant institution. This page does not represent an open application or guarantee admission.</p></div>
      <div className="cards">{steps.map(([number,title,description]) => <article className="card" key={number}><div className="card-number">{number}</div><h3>{title}</h3><p>{description}</p></article>)}</div>
    </div></section>
    <section className="section dark-section"><div className="container"><div className="section-heading"><div className="eyebrow">Our institutions</div><h2>Explore the ZOE FAMILY HUB institutions.</h2><p>ZESOLAM is the active institution. Fellowship and the School of Ministry are coming soon.</p></div><div className="values"><div className="value"><h3>ZOE EXPERIENCE SCHOOL OF LOVE AND MARRIAGE</h3><p>Love, marriage, relationships and family development.</p><Link className="text-link" href="/zesolam">Explore ZESOLAM →</Link></div><div className="value"><h3>ZOE EXPERIENCE FELLOWSHIP</h3><p>Community, connection, encouragement and shared experiences.</p><span className="text-link">COMING SOON</span></div><div className="value"><h3>ZOE EXPERIENCE SCHOOL OF MINISTRY</h3><p>Spiritual formation, ministry learning and leadership development.</p><span className="text-link">COMING SOON</span></div></div><div style={{marginTop:36}}><Link className="button-gold" href="/contact">Send an enquiry</Link></div></div></section>
  </main></PageShell>;
}
