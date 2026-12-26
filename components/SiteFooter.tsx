import Link from "next/link";

export default function SiteFooter() {
  return <footer className="site-footer"><div className="container">
    <div className="footer-grid">
      <div><div className="brand"><span className="brand-mark">Z</span><span className="brand-name">ZOE FAMILY HUB<span>LEARNING · GROWTH · PURPOSE</span></span></div><p>A centre for learning, spiritual growth, family development and purposeful living.</p></div>
      <div><h4>Explore</h4><p><Link href="/about">About the Hub</Link><br/><Link href="/zesolam">School of Love & Marriage</Link><br/><Link href="/ministry">School of Ministry</Link><br/><Link href="/fellowship">Fellowship</Link></p></div>
      <div><h4>Connect</h4><p><Link href="/contact">Contact us</Link><br/>Official programme details and announcements will be published here.</p></div>
    </div>
    <div className="footer-bottom">© {new Date().getFullYear()} ZOE FAMILY HUB. All rights reserved.</div>
  </div></footer>;
}
