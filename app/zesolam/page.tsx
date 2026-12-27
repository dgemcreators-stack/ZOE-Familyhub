import Link from "next/link";
import PageShell from "../../components/PageShell";
import { getPublicSiteContent, getContentText } from "../../lib/public-content";

export const dynamic = "force-dynamic";

const courseAreas = ["Love", "Friendship", "Dating", "Relationships", "Marriage", "Family life"];

export default async function ZesolamPage() {
  const site = await getPublicSiteContent();
  const intro = getContentText(site.content, "zesolam_intro", "ZOE EXPERIENCE SCHOOL OF LOVE AND MARRIAGE (ZESOLAM) is the first active institution of ZOE FAMILY HUB.");
  return <PageShell><main>
    <section className="page-hero zesolam-hero"><div className="container">
      <div className="eyebrow">ZOE FAMILY HUB · Active institution</div>
      <h1>ZOE EXPERIENCE SCHOOL OF LOVE AND MARRIAGE</h1>
      <p className="zesolam-lede">Practical learning for stronger relationships, healthy marriages and purposeful family life.</p>
      <div className="hero-actions"><Link className="button-gold" href="/apply">Register for Batch 6</Link><Link className="button-outline" href="/contact">Contact the School</Link></div>
    </div></section>
    <section className="section"><div className="container content-copy zesolam-content">
      <div className="eyebrow">About the school</div><h2>Learning for meaningful relationships.</h2>
      <p>{intro} The school provides a learning environment focused on love, friendship, dating, relationships, marriage and family development.</p>
      <h2>Batch 6 · 2027</h2>
      <p>Registration is currently advertised as open for Batch 6. The programme information below is taken from the School's current admission notices.</p>
      <div className="zesolam-facts">
        <div><span>Intake</span><strong>Batch 6 · 2027</strong></div>
        <div><span>Registration</span><strong>Open</strong></div>
        <div><span>Programme commencement</span><strong>15 February 2027</strong></div>
        <div><span>Duration</span><strong>4 months</strong></div>
        <div><span>Class days</span><strong>Mondays and Tuesdays</strong></div>
        <div><span>Class time</span><strong>6:00 PM – 8:00 PM</strong></div>
      </div>
      <h2>Course areas</h2>
      <p>The advertised course outline covers these learning areas:</p>
      <div className="zesolam-course-list">{courseAreas.map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong></div>)}</div>
      <h2>Lecturers</h2>
      <div className="lecturer-public-grid">{site.lecturers.filter(person=>person.institution_key==="zesolam").map(person=><article key={person.id}>{person.image_url&&<img src={person.image_url} alt={person.full_name}/>}<h3>{person.full_name}</h3>{person.role_title&&<strong>{person.role_title}</strong>}{person.bio&&<p>{person.bio}</p>}</article>)}</div>
      <p>Lecturer profiles and teaching updates will appear here when published by the administration.</p>
      <h2>Venue and enquiries</h2>
      <div className="zesolam-contact">
        <div><span>Class venue</span><strong>Trinity Salvation Church</strong><p>77 Weather Head, Sabon Gari, Kano State</p></div>
        <div><span>Call / WhatsApp</span><strong><a href="tel:+2348074876161">+234 807 487 6161</a></strong><strong><a href="tel:+2349016761775">+234 901 676 1775</a></strong></div>
      </div>
      <p className="zesolam-note">Please contact the School directly to confirm current availability, registration requirements, fees and any updates to the advertised schedule before making arrangements.</p>
      <div className="hero-actions"><Link className="button-gold" href="/apply">Complete Registration Enquiry</Link><a className="button-outline" href="https://wa.me/2348074876161" target="_blank" rel="noreferrer">WhatsApp the School</a></div>
    </div></section>
    {site.posts.some(post=>post.placement==="institution"&&post.institution_key==="zesolam")&&<section className="section"><div className="container"><div className="eyebrow">From the School</div><h2>News, learning and updates</h2><div className="institution-post-grid">{site.posts.filter(post=>post.placement==="institution"&&post.institution_key==="zesolam").map(post=><article key={post.id}>{post.image_url&&<img src={post.image_url} alt=""/ >}{post.title&&<h3>{post.title}</h3>}{post.body&&<p style={{whiteSpace:"pre-wrap"}}>{post.body}</p>}</article>)}</div></div></section>}
  </main></PageShell>;
}