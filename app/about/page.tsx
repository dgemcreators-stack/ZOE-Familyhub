import PageShell from "../../components/PageShell";
import { getPublicSiteContent, getContentText } from "../../lib/public-content";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const site = await getPublicSiteContent();
  const intro = getContentText(site.content, "about_intro", "ZOE FAMILY HUB brings together learning, spiritual growth and family development.");
  return <PageShell><main>
    <section className="page-hero"><div className="container"><div className="eyebrow">Who we are</div><h1>A connected vision for purposeful living.</h1><p>ZOE FAMILY HUB is a centre for learning, spiritual growth, family development and purposeful living.</p></div></section>
    <section className="section"><div className="container about-page-intro">
      <div className="eyebrow">The heart of the Hub</div>
      <h2>One vision, expressed through three institutions.</h2>
      <p>{intro} The Hub brings together Zoe Experience School of Love and Marriage, Zoe Experience Fellowship and Zoe Experience School of Ministry: distinct expressions connected by a shared commitment to learning, character, relationships and service.</p>
    </div></section>
    <section className="about-editorial">
      <div className="about-editorial-image">{site.posts.find(post=>post.placement==="homepage"&&post.image_url)?.image_url?<img src={site.posts.find(post=>post.placement==="homepage"&&post.image_url)!.image_url} alt="ZOE FAMILY HUB community image"/>:<div className="cms-image-placeholder" aria-label="Upload a homepage image from administration"/>}</div>
      <div className="about-editorial-copy"><div className="eyebrow">Our approach</div><h2>Growth that reaches beyond the classroom.</h2><p>We believe learning is most meaningful when it shapes everyday choices, strengthens relationships and equips people to contribute with integrity. Our approach brings understanding, personal formation and community into one shared journey.</p></div>
    </section>
    <section className="section about-principles"><div className="container">
      <div className="eyebrow">What guides us</div><h2>Vision, mission and values.</h2>
      <div className="principle-grid">
        <article><span>01</span><h3>Our vision</h3><p>To nurture people who are equipped to build healthy relationships, grow in spiritual understanding, serve with integrity and live purposefully.</p></article>
        <article><span>02</span><h3>Our mission</h3><p>To provide connected opportunities for learning, spiritual and personal development, family growth and meaningful community.</p></article>
        <article><span>03</span><h3>Our values</h3><p>Learning, character, love, family, service, integrity and purposeful living guide the work and aspirations of the Hub.</p></article>
      </div>
    </div></section>
    <section className="vision-band"><div className="container vision-band-inner"><div className="eyebrow">Three expressions · One purpose</div><h2>Learning with intention.<br/>Growing in character.<br/><em>Living with purpose.</em></h2></div></section>
  </main></PageShell>;
}
