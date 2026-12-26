import PageShell from "../../components/PageShell";
import { getPublicSiteContent, getContentText } from "../../lib/public-content";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const site = await getPublicSiteContent();
  const intro = getContentText(site.content, "about_intro", "ZOE FAMILY HUB brings together learning, spiritual growth and family development.");
  return <PageShell><main><section className="page-hero"><div className="container"><div className="eyebrow">Who we are</div><h1>About ZOE FAMILY HUB</h1><p>A connected vision for learning, spiritual growth, family development and purposeful living.</p></div></section>
    <section className="section"><div className="container content-copy"><h2>One vision, expressed in three institutions.</h2><p>{intro} The Hub is the shared home for three expressions: Zoe Experience School of Love and Marriage, Zoe Experience School of Ministry, and Zoe Experience Fellowship. Together, they provide a framework for learning, formation and community.</p><h2>Our vision</h2><p>To nurture people who are equipped to build healthy relationships, grow in spiritual understanding, serve with integrity and live purposefully.</p><h2>Our approach</h2><ul><li>Learning that connects understanding with everyday life.</li><li>Personal and spiritual development rooted in character.</li><li>Community that encourages belonging, service and mutual support.</li></ul><p>Specific leadership details, official statements and programme information can be added once confirmed by the Hub.</p></div></section>
  </main></PageShell>;
}
