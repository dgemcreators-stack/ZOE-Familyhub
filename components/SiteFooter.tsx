import Link from "next/link";

export default function SiteFooter() {
  return <footer className="site-footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand-column">
          <Link href="/" className="brand" aria-label="ZOE FAMILY HUB home">
            <span className="brand-mark">Z</span>
            <span className="brand-name">ZOE FAMILY HUB<span>LEARNING · GROWTH · PURPOSE</span></span>
          </Link>
          <p>A centre for learning, spiritual growth, family development and purposeful living.</p>
        </div>
        <div><h4>The Hub</h4><ul><li><Link href="/about">About ZOE FAMILY HUB</Link></li><li><Link href="/admissions">Admissions</Link></li><li><Link href="/contact">Contact</Link></li></ul></div>
        <div><h4>Our institutions</h4><ul><li><Link href="/zesolam">School of Love & Marriage</Link></li><li><Link href="/fellowship">ZOE Experience Fellowship</Link></li><li><Link href="/ministry">School of Ministry</Link></li></ul></div>
        <div><h4>Get in touch</h4><p>For verified programme information, admissions enquiries and general questions, contact the Hub.</p><Link className="footer-contact-link" href="/contact">Send an enquiry <span aria-hidden="true">↗</span></Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} ZOE FAMILY HUB. All rights reserved.</span><span>LEARNING · GROWTH · PURPOSE</span></div>
    </div>
  </footer>;
}
