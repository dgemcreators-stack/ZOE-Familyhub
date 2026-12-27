import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/zesolam", label: "Love & Marriage" },
  { href: "/fellowship", label: "Fellowship" },
  { href: "/ministry", label: "Ministry" },
  { href: "/contact", label: "Contact" }
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container nav">
        <Link href="/" className="brand" aria-label="ZOE FAMILY HUB home">
          <span className="brand-mark">Z</span>
          <span className="brand-name">
            ZOE FAMILY HUB
            <span>LEARNING · GROWTH · PURPOSE</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {links.map((link) => (
            <Link href={link.href} key={link.href}>{link.label}</Link>
          ))}
        </nav>

        <Link className="nav-cta" href="/apply">Apply to ZESOLAM</Link>

        <details className="mobile-nav">
          <summary aria-label="Open navigation menu">
            <span className="menu-icon" aria-hidden="true"><i></i><i></i><i></i></span>
            <span>Menu</span>
          </summary>
          <nav className="mobile-nav-panel" aria-label="Mobile navigation">
            {links.map((link) => (
              <Link href={link.href} key={link.href}>{link.label}</Link>
            ))}
            <Link className="mobile-nav-cta" href="/apply">Apply to ZESOLAM</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
