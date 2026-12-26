import Link from "next/link";

export default function SiteHeader() {
  return <header className="site-header"><div className="container nav">
    <Link href="/" className="brand"><span className="brand-mark">Z</span><span className="brand-name">ZOE FAMILY HUB<span>LEARNING · GROWTH · PURPOSE</span></span></Link>
    <nav className="nav-links" aria-label="Main navigation">
      <Link href="/">Home</Link><Link href="/about">About</Link><Link href="/zesolam">Love & Marriage</Link><Link href="/fellowship">Fellowship · Soon</Link><Link href="/ministry">Ministry · Soon</Link><Link href="/contact">Contact</Link>
    </nav>
    <Link className="nav-cta" href="/apply">Apply to ZESOLAM</Link>
  </div></header>;
}
