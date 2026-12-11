'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV } from '@/lib/site';
import Logo from './Logo';

export default function Nav() {
  const path = usePathname();
  const [overDark, setOverDark] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      const dark = document.querySelector('[data-nav-dark]');
      setOverDark(Boolean(dark && dark.getBoundingClientRect().bottom > 64));
      // Zipline-style: hide on scroll down, show on scroll up
      setHidden(y > 300 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [path]);
  useEffect(() => setOpen(false), [path]);
  const dark = overDark && !open;
  return (
    <header className={`nav ${dark ? 'nav--dark' : 'nav--light'} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav-inner">
        <Link href="/" className="nav-logo" aria-label="Hovernest home"><Logo /></Link>
        <nav className="nav-links" aria-label="Primary">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={path.startsWith(n.href) ? 'is-active' : ''}>{n.label}</Link>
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
