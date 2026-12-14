import Link from 'next/link';
import { SITE, NAV, APPLY_URL } from '@/lib/site';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-cta">
            <p className="footer-kicker">Built in India. Deployed globally.</p>
            <div className="btn-row">
              <Link href="/partner" className="btn btn--light">Partner with Us</Link>
              <Link href="/internship" className="btn btn--ghost-light">Explore Internships</Link>
            </div>
          </div>
          <div className="footer-cols">
            <div>
              <h4>Explore</h4>
              <ul>
                {NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
                <li><Link href="/journal/ai-flight-controllers">Journal</Link></li>
              </ul>
            </div>
            <div>
              <h4>Work with us</h4>
              <ul>
                <li><Link href="/partner">Partner with Us</Link></li>
                <li><a href={APPLY_URL} target="_blank" rel="noopener">Apply for the internship</a></li>
                <li><Link href="/careers">Open roles</Link></li>
                <li><Link href="/technology#platforms">Request a quote</Link></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                {SITE.socials.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener">{s.label}</a></li>)}
              </ul>
            </div>
          </div>
        </div>
        <p className="footer-word" aria-hidden>Hovernest.</p>
        <div className="footer-base">
          <Logo mono />
          <address>{SITE.legalName} · {SITE.address.join(' ')}</address>
          <div className="footer-legal">
            <span>© {new Date().getFullYear()} {SITE.legalName}</span>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/cookies">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
