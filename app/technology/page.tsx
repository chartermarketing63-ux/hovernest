import type { Metadata } from 'next';
import Link from 'next/link';
import DroneViewer from '@/components/DroneViewer';
import Reveal from '@/components/Reveal';
import { HERO_SPECS, NEUROFC, PATHWAY, PRODUCTS, COMPLIANCE } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Technology',
  description: 'AI-native VTOL drone platforms, the NeuroFC flight controller, and the deployment pathway behind every Hovernest mission.',
};

export default function TechnologyPage() {
  return (
    <>
      <section className="thero" data-nav-dark>
        <div className="wrap thero-head">
          <p className="eyebrow eyebrow--light">Technology</p>
          <h1 className="mega mega--xxl mega--light">Meet the drone.</h1>
          <p className="body-l body--light">AI-native VTOL, built in India. Drag to look around it.</p>
        </div>
        <DroneViewer />
        <div className="wrap">
          <ul className="specs specs--hero">
            {HERO_SPECS.map((s) => <li key={s.l}><b>{s.v}<small>{s.u}</small></b><span>{s.l}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="section section--cream">
        <div className="wrap nfc">
          <Reveal className="nfc-copy">
            <p className="eyebrow">NeuroFC · AI-native control</p>
            <h2 className="mega">Three parallel threads. One deterministic kernel.</h2>
            <p className="body-m">Perception, world-modelling and mission cognition run simultaneously. When sensor inputs degrade or conditions shift, the system doesn&apos;t freeze or fall back to manual. It reconfigures and continues executing.</p>
            <ul className="stats">{NEUROFC.stats.map((s) => <li key={s.l}><b>{s.v}</b><span>{s.l}</span></li>)}</ul>
            <ul className="nfc-how">{NEUROFC.how.map((h) => <li key={h.t}><strong>{h.t}</strong><span>{h.d}</span></li>)}</ul>
          </Reveal>
          <Reveal className="nfc-media" delay={100}><img src="/images/site/neurofc_board.webp" alt="NeuroFC circuit board" loading="lazy" /></Reveal>
        </div>
      </section>

      <section className="section section--white" id="platforms">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">Official spec sheets</p>
            <h2 className="mega mega--xl">Platforms built<br />for real missions.</h2>
          </Reveal>
          <div className="products">
            {PRODUCTS.map((p, i) => (
              <Reveal key={p.id} as="article" className="product" delay={(i % 2) * 80}>
                <div className="product-media"><img src={p.image} alt={p.name} loading="lazy" /></div>
                <div className="product-body">
                  <div className="product-meta"><span>{p.code}</span><span className={`tag ${p.status === 'Available' ? 'tag--ok' : ''}`}>{p.status}</span></div>
                  <h3 className="mega mega--sm">{p.name}</h3>
                  <p className="body-s">{p.tagline} {p.desc}</p>
                  <dl className="product-specs">
                    {p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                  </dl>
                  <ul className="product-feats">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                  <Link href={`/partner?type=Product%20Quote&product=${encodeURIComponent(p.name)}`} className="btn btn--ghost btn--sm">Request quote</Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow eyebrow--light">Deployment pathway</p>
            <h2 className="mega mega--xl mega--light">From first contact<br />to final delivery.</h2>
            <p className="body-m body--light">A structured five-phase process. A successful pilot starts a transition sequence: programmes are engineered to evolve, not expire.</p>
          </Reveal>
          <ol className="pathway">
            {PATHWAY.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 70}>
                <span className="pathway-n">0{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </Reveal>
            ))}
          </ol>
          <ul className="why-chips why-chips--center">{COMPLIANCE.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </section>

      <section className="section section--cream">
        <div className="wrap split-cta">
          <Reveal>
            <h2 className="mega">Need a mission-specific configuration?</h2>
            <p className="body-m">We package these baseline platforms into deployment-ready configurations for healthcare, survey, agriculture, inspection and autonomous logistics.</p>
          </Reveal>
          <Reveal className="split-cta-actions" delay={100}>
            <Link href="/partner?type=Partnership" className="btn btn--primary">Discuss a custom solution</Link>
            <Link href="/internship" className="btn btn--ghost">Help build it: Internship</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
