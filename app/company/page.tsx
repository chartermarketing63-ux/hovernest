import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import LogoStrip from '@/components/LogoStrip';
import { COMMITMENTS, GALLERY, TEAM } from '@/lib/content';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Company',
  description: "Hovernest Private Limited builds AI-native VTOL drone platforms in Chennai. Our goal: India's largest drone delivery partner by 2030.",
};

export default function CompanyPage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <p className="eyebrow">About Hovernest</p>
          <h1 className="mega mega--xxl">Autonomous drone<br />innovation.</h1>
          <p className="body-l">We build next-generation autonomous aerial systems, designed for real-world reliability. Built in India, engineered for global deployment.</p>
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap vision">
          <Reveal><p className="eyebrow">Our vision</p></Reveal>
          <Reveal delay={80}>
            <p className="statement">Drone delivery, within reach of every community in India. <span className="muted">Our goal is to become India&apos;s largest drone delivery partner by 2030, and to bring the science behind it along for the ride, so more people understand how autonomous flight actually works.</span></p>
            <p className="signoff">— Brighten Samuel &amp; the Hovernest team</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow">The mission</p><h2 className="mega mega--xl">Three commitments<br />behind every flight.</h2></Reveal>
          <div className="cards3">
            {COMMITMENTS.map((c, i) => (
              <Reveal key={c.title} className="card-img" delay={i * 80}>
                <div className="card-img-media"><img src={c.image} alt="" loading="lazy" /></div>
                <h3 className="mega mega--sm">{c.title}</h3>
                <p className="body-s">{c.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow">Leadership</p><h2 className="mega mega--xl">The people behind<br />the platform.</h2></Reveal>
          <div className="team">
            {TEAM.map((t, i) => (
              <Reveal key={t.name} className="person" delay={i * 80}>
                <span className="person-avatar" aria-hidden>{t.initials}</span>
                <h3>{t.name}</h3>
                <p className="person-role">{t.role}</p>
                <p className="body-s">{t.bio}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <LogoStrip />

      <section className="section section--dark" id="gallery">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow eyebrow--light">Gallery</p><h2 className="mega mega--xl mega--light">Missions, technology<br />and field operations.</h2></Reveal>
          <div className="gallery">
            {GALLERY.map((g, i) => (
              <Reveal key={g.src} as="figure" className={`gallery-tile ${i === 0 ? 'is-wide' : ''}`} delay={(i % 3) * 70}>
                <img src={g.src} alt={g.t} loading="lazy" />
                <figcaption><span>{g.k}</span><strong>{g.t}</strong><em>{g.l}</em></figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="wrap split-cta">
          <Reveal>
            <h2 className="mega">Help build the future of autonomous logistics.</h2>
            <p className="body-m">{SITE.legalName} · {SITE.address.join(' ')}</p>
          </Reveal>
          <Reveal className="split-cta-actions" delay={100}>
            <Link href="/careers" className="btn btn--primary">View open roles</Link>
            <Link href="/partner" className="btn btn--ghost">Partner with Us</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
