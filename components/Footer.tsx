import Link from 'next/link';
import { SITE, NAV } from '@/lib/site';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-cta">
          <h2 className="footer-big">Let&apos;s fly India forward.</h2>
          <div className="btn-row">
            <Link href="/partner" className="btn btn--light">Partner with Us</Link>
            <Link href="/internship" className="btn btn--ghost-light">Explore Internships</Link>
          </div>
        </div>
        <div className="footer-grid">
          <div>
            <Logo mono />
            <p className="footer-note">{SITE.tagline}<br />Hospitals, pharmacies and homes, connected by air.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>{NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Work with us</h4>
            <ul>
              <li><Link href="/partner">Partner with Us</Link></li>
              <li><Link href="/internship">Apply for the internship</Link></li>
              <li><Link href="/careers">Open roles</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              {SITE.phone && <li><a href={`tel:${SITE.phone}`}>{SITE.phone}</a></li>}
              {SITE.socials.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener">{s.label}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} Hovernest. All rights reserved.</span>
          <span>Made in India 🇮🇳</span>
        </div>
      </div>
    </footer>
  );
}
