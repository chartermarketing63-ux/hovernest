'use client';
import { useScrollProgress, stepOf } from '@/lib/useScroll';
import { COMMITMENTS, COMPLIANCE } from '@/lib/content';

/** Black pinned section: headline + diamond-masked images, cycling through the three commitments. */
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
          <div className="diamonds">
            {COMMITMENTS.map((c, i) => (
              <div key={c.image} className={`diamond-set ${i === active ? 'is-on' : ''}`}>
                <div className="diamond diamond--top" style={{ backgroundImage: `url(${c.image})` }} />
                <div className="diamond diamond--bottom" style={{ backgroundImage: `url(${c.image})` }} />
              </div>
            ))}
          </div>
        </div>
        <div className="why-rail" aria-hidden><span style={{ transform: `scaleY(${p})` }} /></div>
      </div>
    </section>
  );
}
