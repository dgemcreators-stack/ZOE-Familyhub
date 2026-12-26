import Link from "next/link";

export default function AdminLoginPage() {
  return (
    <main className="admin-login-page">
      <section className="admin-login-card">
        <Link href="/" className="admin-brand admin-login-brand"><span className="admin-brand-mark">Z</span><span>ZOE FAMILY HUB<small>ADMINISTRATION</small></span></Link>
        <span className="admin-kicker">SECURE ADMIN ACCESS</span>
        <h1>Administrator sign-in</h1>
        <p>Secure sign-in is the next integration stage. Supabase authentication has not been connected, so this page does not collect passwords or pretend to sign anyone in.</p>
        <div className="admin-login-status"><b>Authentication not configured</b><span>Only authorised accounts will be permitted after Supabase Auth and the admin access list are set up.</span></div>
        <Link className="button-gold admin-login-button" href="/admin">Return to admin preview</Link>
        <Link className="admin-login-back" href="/">Back to public website</Link>
      </section>
    </main>
  );
}
