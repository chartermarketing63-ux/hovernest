import { RECOGNITION } from '@/lib/content';

export default function LogoStrip({ label = 'Recognised and supported by' }: { label?: string }) {
  const items = [...RECOGNITION, ...RECOGNITION];
  return (
    <section className="logos" aria-label={label}>
      <p className="logos-label">{label}</p>
      <div className="logos-track">
        <div className="logos-row">
          {items.map((r, i) => (
            <div className="logos-item" key={i} aria-hidden={i >= RECOGNITION.length}>
              {r.logo ? <img src={r.logo} alt={r.name} /> : (<><strong>{r.name}</strong><span>{r.sub}</span></>)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
