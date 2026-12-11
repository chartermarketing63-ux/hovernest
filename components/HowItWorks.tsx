'use client';
import { useScrollProgress, stepOf, clamp } from '@/lib/useScroll';

const STEPS = [
  { t: ['Request', 'a delivery'], d: 'A hospital, clinic or business requests a delivery in the Hovernest app. Blood, vaccines, medicines or parts.' },
  { t: ['Watch', 'it fly'], d: 'Our VTOL lifts off, then cruises on wings. NeuroFC adapts the route to weather and obstacles in real time.' },
  { t: ['Receive', 'it'], d: 'The payload arrives cold-chain safe, right where it is needed. The drone returns to base for its next mission.' },
];

/** Pinned "How it works" with a phone-style card that changes per step. */
export default function HowItWorks() {
  const [ref, p] = useScrollProgress<HTMLElement>();
  const active = stepOf(p, STEPS.length);
  const local = clamp(p * STEPS.length - active);
  return (
    <section ref={ref} className="how" style={{ height: '340vh' }}>
      <div className="how-sticky">
        <div className="wrap how-grid">
          <h2 className="mega how-label">How<br />Hovernest<br />works</h2>
          <div className="phone" aria-hidden>
            <div className="phone-top"><span>Hovernest</span><span className="phone-dot" /></div>
            {active === 0 && (
              <div className="phone-body">
                <p className="phone-k">New delivery</p>
                <div className="phone-row"><span>O-negative blood</span><b>× 2 units</b></div>
                <div className="phone-row"><span>Cold chain</span><b>2–8 °C</b></div>
                <div className="phone-row"><span>Drop point</span><b>PHC Annanur</b></div>
                <div className="phone-cta" style={{ opacity: 0.5 + local * 0.5 }}>Request delivery</div>
              </div>
            )}
            {active === 1 && (
              <div className="phone-body">
                <p className="phone-k">In flight</p>
                <div className="phone-map">
                  <svg viewBox="0 0 200 120"><path d="M20 100 C 70 90, 80 30, 180 20" /></svg>
                  <span className="phone-drone" style={{ offsetDistance: `${local * 100}%` }} />
                </div>
                <div className="phone-stats">
                  <div><b>{Math.max(1, Math.round(14 - local * 12))} min</b><span>ETA</span></div>
                  <div><b>4.1 °C</b><span>Payload</span></div>
                  <div><b>{Math.round(80 + local * 12)} km/h</b><span>Speed</span></div>
                </div>
              </div>
            )}
            {active === 2 && (
              <div className="phone-body phone-done">
                <div className="phone-check">✓</div>
                <p className="phone-big">Delivered</p>
                <p className="phone-small">2 units · 4.0 °C on arrival</p>
              </div>
            )}
            <div className="phone-steps">{STEPS.map((_, i) => <span key={i} className={i <= active ? 'is-on' : ''} />)}</div>
          </div>
          <div className="how-steps">
            {STEPS.map((s, i) => (
              <div key={i} className={`how-step ${i === active ? 'is-on' : ''}`} aria-hidden={i !== active}>
                <h3 className="mega">{s.t[0]}<br />{s.t[1]}</h3>
                <p className="body-m">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
