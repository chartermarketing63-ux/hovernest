'use client';
import { useScrollProgress, stepOf } from '@/lib/useScroll';
import { COMMITMENTS, COMPLIANCE } from '@/lib/content';

/** Black pinned section: headline + diamond-wipe image stage, cycling through the three commitments. */
export default function WhyDiamonds() {
  const [ref, p] = useScrollProgress<HTMLElement>();
  const active = stepOf(p, COMMITMENTS.length);
  return (
    <section ref={ref} className="why" style={{ height: `${COMMITMENTS.length * 100 + 30}vh` }}>
      <div className="why-sticky">
        <div className="wrap why-grid">
          <div className="why-copy">
            <p className="eyebrow eyebrow--light">Why Hovernest?</p>
            {COMMITMENTS.map((c, i) => (
              <div key={c.title} className={`why-item ${i === active ? 'is-on' : ''}`} aria-hidden={i !== active}>
                <h2 className="mega mega--light">{c.title}</h2>
                <p className="body-m body--light">{c.body}</p>
              </div>
            ))}
            <ul className="why-chips">{COMPLIANCE.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div className="why-stage" style={{ ['--p' as string]: p.toFixed(4) }}>
            <span className="why-ring why-ring--a" aria-hidden />
            <span className="why-ring why-ring--b" aria-hidden />
            <span className="why-ghost" aria-hidden>{String(active + 1).padStart(2, '0')}</span>
            <figure className="why-frame">
              {COMMITMENTS.map((c, i) => (
                <div key={c.image} className={`why-layer ${i <= active ? 'is-on' : ''}`} style={{ zIndex: i + 1 }}>
                  <img src={c.image} alt="" loading="lazy" />
                </div>
              ))}
              <span key={active} className="why-burst" aria-hidden />
              <figcaption className="why-cap">
                <span className="why-count">
                  {String(active + 1).padStart(2, '0')} <em>/ {String(COMMITMENTS.length).padStart(2, '0')}</em>
                </span>
                <span className="why-steps" aria-hidden>
                  {COMMITMENTS.map((c, i) => (
                    <i key={c.title} className={i <= active ? 'is-on' : ''} />
                  ))}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
        <div className="why-rail" aria-hidden><span style={{ transform: `scaleY(${p})` }} /></div>
      </div>
    </section>
  );
}
