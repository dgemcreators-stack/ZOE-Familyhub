import Link from "next/link";
import PageShell from "../components/PageShell";
import { getPublicSiteContent } from "../lib/public-content";

const institutions = [
  { number: "01", title: "ZOE EXPERIENCE SCHOOL OF LOVE AND MARRIAGE", short: "Learning and guidance for healthy relationships, marriage, family life and purposeful homes.", href: "/zesolam", action: "Explore ZESOLAM", status: "NOW OPEN", available: true },
  { number: "02", title: "ZOE EXPERIENCE FELLOWSHIP", short: "A community for connection, fellowship, encouragement, growth and shared experiences.", href: "/fellowship", action: "Coming soon", status: "COMING SOON", available: false },
  { number: "03", title: "ZOE EXPERIENCE SCHOOL OF MINISTRY", short: "A place for spiritual formation, ministry learning, leadership development and service.", href: "/ministry", action: "Coming soon", status: "COMING SOON", available: false }
];

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const site = await getPublicSiteContent();
  const institutionLinks: Record<string, string> = { zesolam: "/zesolam", fellowship: "/fellowship", ministry: "/ministry" };
  const institutionFallbacks: Record<string, string> = {
    zesolam: "Learning and guidance for healthy relationships, marriage, family life and purposeful homes.",
    fellowship: "A community for connection, fellowship, encouragement, growth and shared experiences.",
    ministry: "A place for spiritual formation, ministry learning, leadership development and service."
  };
  const publicInstitutions = site.institutions.length
    ? site.institutions.map((item, index) => ({
        number: String(index + 1).padStart(2, "0"),
        title: item.name,
        short: item.description || institutionFallbacks[item.institution_key],
        href: institutionLinks[item.institution_key],
        action: item.status === "active" ? "Explore institution" : "Coming soon",
        status: item.status === "active" ? "NOW OPEN" : "COMING SOON",
        available: item.status === "active"
      }))
    : institutions;

  return <PageShell>
    <main>
      <section className="editorial-hero">
        <div className="container editorial-hero-grid">
          <div className="editorial-hero-copy">
            <div className="eyebrow">A centre for purposeful living</div>
            
            <h1>WHERE LEARNING MEETS PURPOSE.<br/><em>ZESOLAM FAMILY HUB</em></h1>
            <p className="editorial-lede">A centre dedicated to developing people, strengthening families, building meaningful relationships and inspiring purposeful living.</p>
            <div className="hero-actions">
              <Link className="button-gold" href="/about">Discover our vision</Link>
              <Link className="button-text-light" href="#expressions">Explore the Hub <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="hero-signature">LEARNING <span>·</span> GROWTH <span>·</span> PURPOSE</div>
          </div>
          <div className="editorial-hero-image">{site.posts.find(post=>post.placement==="homepage"&&post.image_url)?.image_url ? <img src={site.posts.find(post=>post.placement==="homepage"&&post.image_url)!.image_url} alt="ZOE FAMILY HUB featured update" /> : <div className="cms-image-placeholder" aria-label="Featured image will appear here when uploaded" />}</div>
        </div>
      </section>

      {(site.announcements.length > 0 || site.posts.some(post=>post.placement==="homepage")) && <section className="announcement-strip"><div className="container"><span className="eyebrow">From the Hub</span><div className="announcement-items">{site.announcements.map(item => <article key={item.id}><h3>{item.title}</h3><p>{item.body}</p></article>)}{site.posts.filter(post=>post.placement==="homepage").map(post=><article key={post.id}>{post.image_url&&<img src={post.image_url} alt="" style={{width:"100%",maxHeight:320,objectFit:"cover"}}/>}{post.title&&<h3>{post.title}</h3>}{post.body&&<p style={{whiteSpace:"pre-wrap"}}>{post.body}</p>}</article>)}</div></div></section>}

      <section className="section expressions-section" id="expressions">
        <div className="container">
          <div className="section-intro-row">
            <div><div className="eyebrow">The foundation</div><h2>One vision.<br/><em>Three expressions.</em></h2></div>
            <p>ZOE FAMILY HUB brings learning, personal development and community together in a shared commitment to purposeful living.</p>
          </div>
          <div className="expression-grid">
            <article><span className="expression-number">01</span><div className="eyebrow">Learning</div><h3>Gain knowledge for a better tomorrow.</h3><p>Build understanding through intentional teaching, guided discovery and practical development.</p></article>
            <article><span className="expression-number">02</span><div className="eyebrow">Growth</div><h3>Develop mind, character and purpose.</h3><p>Make room for spiritual, personal and relational maturity throughout life.</p></article>
            <article><span className="expression-number">03</span><div className="eyebrow">Family</div><h3>Build strong and lasting relationships.</h3><p>Strengthen the connections and values that help people and communities flourish.</p></article>
          </div>
        </div>
      </section>

      <section className="about-editorial">
        <div className="about-editorial-image"><div className="cms-image-placeholder" aria-label="Upload an About image from administration" /></div>
        <div className="about-editorial-copy">
          <div className="eyebrow">About ZOE FAMILY HUB</div>
          <h2>A place for learning, growth and purpose.</h2>
          <p>ZOE FAMILY HUB is a connected home for education, spiritual development and family life. Through its three expressions, the Hub seeks to equip people with knowledge, strengthen character and encourage meaningful contribution.</p>
          <Link className="text-link" href="/about">Discover our vision <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="section institutions-section" id="institutions">
        <div className="container">
          <div className="section-intro-row">
            <div><div className="eyebrow">Our institutions</div><h2>Three paths.<br/><em>One shared purpose.</em></h2></div>
            <p>Explore the distinct expressions of ZOE FAMILY HUB. ZESOLAM is open; Fellowship and the School of Ministry are being prepared.</p>
          </div>
          <div className="institution-list">{publicInstitutions.map(item => <article className="institution-row" key={item.number}>
            <span className="institution-index">{item.number}</span>
            <div className="institution-copy"><span className="institution-status">{item.status}</span><h3>{item.title}</h3><p>{item.short}</p></div>
            {item.available ? <Link className="institution-link" href={item.href} aria-label={item.action + ": " + item.title}>↗</Link> : <span className="institution-link" aria-label="Coming soon">—</span>}
          </article>)}</div>
        </div>
      </section>

      <section className="vision-band">
        <div className="container vision-band-inner">
          <div className="eyebrow">Our commitment</div>
          <h2>To learn with intention.<br/>To grow with character.<br/><em>To live with purpose.</em></h2>
          <Link className="button-outline" href="/about">Our vision & mission</Link>
        </div>
      </section>

      <section className="section closing-section"><div className="container closing-inner"><div className="eyebrow">Your next step</div><h2>There is a place for you in the journey.</h2><p>Explore the active institution or contact the Hub for verified programme and participation information.</p><div className="hero-actions"><Link className="button-gold" href="/zesolam">Explore ZESOLAM</Link><Link className="button-text-dark" href="/contact">Speak with our team ↗</Link></div></div></section>
    </main>
  </PageShell>;
}
