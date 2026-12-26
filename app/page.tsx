import Link from "next/link";
import PageShell from "../components/PageShell";
import { getPublicSiteContent, getContentText } from "../lib/public-content";

const institutions = [
  { number: "01", title: "ZOE EXPERIENCE SCHOOL OF LOVE AND MARRIAGE", short: "Learning and guidance for healthy relationships, marriage, family life and purposeful homes.", href: "/zesolam", action: "Explore ZESOLAM", status: "NOW OPEN", available: true },
  { number: "02", title: "ZOE EXPERIENCE FELLOWSHIP", short: "A community for connection, fellowship, encouragement, growth and shared experiences.", href: "/fellowship", action: "Coming soon", status: "COMING SOON", available: false },
  { number: "03", title: "ZOE EXPERIENCE SCHOOL OF MINISTRY", short: "A place for spiritual formation, ministry learning, leadership development and service.", href: "/ministry", action: "Coming soon", status: "COMING SOON", available: false }
];

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const site = await getPublicSiteContent();
  const intro = getContentText(site.content, "homepage_intro", "A centre for learning, spiritual growth, family development and purposeful living.");
  const institutionLinks: Record<string, string> = { zesolam: "/zesolam", fellowship: "/fellowship", ministry: "/ministry" };
  const institutionFallbacks: Record<string, string> = { zesolam: "Learning and guidance for healthy relationships, marriage, family life and purposeful homes.", fellowship: "A community for connection, fellowship, encouragement, growth and shared experiences.", ministry: "A place for spiritual formation, ministry learning, leadership development and service." };
  const publicInstitutions = site.institutions.length ? site.institutions.map((item, index) => ({ number: String(index + 1).padStart(2, "0"), title: item.name, short: item.description || institutionFallbacks[item.institution_key], href: institutionLinks[item.institution_key], action: item.status === "active" ? "Explore institution" : "Coming soon", status: item.status === "active" ? "NOW OPEN" : "COMING SOON", available: item.status === "active" })) : institutions;
  return <PageShell>
    <main>
      <section className="hero"><div className="container">
        <div className="eyebrow">One vision · Three expressions</div>
        <h1>WELCOME TO <em>ZOE</em><br/>FAMILY HUB</h1>
        <p>{intro} Discover a place where people are equipped to grow in knowledge, character, relationships and service.</p>
        <div className="hero-actions"><Link className="button-gold" href="/about">Discover our vision</Link><Link className="button-outline" href="#institutions">Explore our institutions</Link></div>
      </div></section>
      {site.announcements.length > 0 && <section className="section" style={{paddingTop:28,paddingBottom:28}}><div className="container"><div className="eyebrow">LATEST ANNOUNCEMENTS</div><div className="cards">{site.announcements.map(item => <article className="card" key={item.id}><h3>{item.title}</h3><p style={{whiteSpace:"pre-wrap"}}>{item.body}</p></article>)}</div></div></section>}
      <section className="section"><div className="container intro-grid">
        <div className="section-heading"><div className="eyebrow">About the hub</div><h2>Growing people. Strengthening families. Equipping purpose.</h2><p>ZOE FAMILY HUB brings together learning, spiritual development and community in one connected vision. Through its three expressions, the Hub is designed to support growth at every stage of life and service.</p><Link className="text-link" href="/about">Learn about our vision →</Link></div>
        <div className="intro-panel"><strong>One vision.<br/>Three expressions.</strong><p>Education, formation and fellowship working together to nurture purposeful living and stronger communities.</p></div>
      </div></section>
      <section className="section" id="institutions" style={{background:"#f0ede6"}}><div className="container">
        <div className="section-heading"><div className="eyebrow">Our institutions</div><h2>Three expressions. One shared purpose.</h2><p>Explore the institutions that make up ZOE FAMILY HUB. ZESOLAM is open; the other two expressions are coming soon.</p></div>
        <div className="cards">{publicInstitutions.map(item => <article className="card" key={item.number}><div className="card-number">{item.number}</div><span style={{display:"inline-block",alignSelf:"flex-start",marginTop:12,padding:"7px 10px",fontSize:10,fontWeight:700,letterSpacing:".12em",background:item.available?"#e9f1e9":"#eee8dc",color:item.available?"#315c3a":"#8b6b38"}}>{item.status}</span><h3>{item.title}</h3><p>{item.short}</p><Link className="text-link" href={item.href}>{item.action} →</Link></article>)}</div>
      </div></section>
      <section className="section dark-section"><div className="container">
        <div className="section-heading"><div className="eyebrow">Our shared commitment</div><h2>A place to learn, become and belong.</h2><p>Every expression of the Hub contributes to a wider journey of meaningful growth.</p></div>
        <div className="values"><div className="value"><h3>Learning</h3><p>Build understanding through intentional teaching, guided discovery and practical development.</p></div><div className="value"><h3>Growth</h3><p>Encourage spiritual, personal and relational maturity through a supportive environment.</p></div><div className="value"><h3>Purpose</h3><p>Equip people to contribute positively to their families, communities and areas of service.</p></div></div>
      </div></section>
      <section className="section"><div className="container" style={{textAlign:"center"}}><div className="eyebrow">Take the next step</div><div className="section-heading" style={{margin:"12px auto 28px"}}><h2>Find your place in the ZOE FAMILY HUB journey.</h2><p>Explore ZESOLAM or contact the team for verified programme and participation information.</p></div><Link className="button-gold" href="/contact">Contact the Hub</Link></div></section>
    </main>
  </PageShell>;
}
