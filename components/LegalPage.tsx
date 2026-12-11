import { LEGAL } from '@/lib/content';

export default function LegalPage({ id }: { id: keyof typeof LEGAL }) {
  const d = LEGAL[id];
  return (
    <section className="phero legal">
      <div className="wrap legal-inner">
        <p className="eyebrow">Legal</p>
        <h1 className="mega mega--xl">{d.title}</h1>
        <p className="body-l">{d.sub}</p>
        <ol>
          {d.sections.map(([h, p]) => <li key={h}><h2>{h}</h2><p>{p}</p></li>)}
        </ol>
      </div>
    </section>
  );
}
