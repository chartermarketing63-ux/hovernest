'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV } from '@/lib/site';
import Logo from './Logo';

export default function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(true);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 24);
      // stay in dark mode while a dark hero is under the bar
      const hero = document.querySelector('[data-nav-dark]');
      setOverDark(Boolean(hero && hero.getBoundingClientRect().bottom > 76));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [path]);
  useEffect(() => setOpen(false), [path]);
  const dark = overDark && !open;
  return (
    <header className={`nav ${dark ? 'nav--dark' : 'nav--light'} ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav-inner">
        <Link href="/" className="nav-logo" aria-label="Hovernest home"><Logo /></Link>
        <nav className="nav-links" aria-label="Primary">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={path === n.href ? 'is-active' : ''}>{n.label}</Link>
          ))}
        </nav>
        <Link href="/partner" className="btn btn--sm nav-cta">Partner with Us</Link>
        <button className="nav-burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
      <div className="nav-sheet" hidden={!open}>
        {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        <Link href="/partner" className="btn btn--primary">Partner with Us</Link>
      </div>
    </header>
  );
}
