import { TRACKS, type Track } from '@/lib/site';
import { IconChip, IconCode, IconGear } from './Icons';
import Reveal from './Reveal';

const ICONS = { gear: IconGear, chip: IconChip, code: IconCode };

export function TrackIcon({ t, className }: { t: Track; className?: string }) {
  const I = ICONS[t.icon];
  return <I className={className} />;
}

/** Three track cards: eligible departments + example projects. `detailed` lists every module. */
export default function TrackCards({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className={`tracks ${detailed ? 'tracks--detailed' : ''}`}>
      {TRACKS.map((t, i) => (
        <Reveal key={t.id} as="article" className="track" delay={i * 90}>
          <div className="track-top">
            <span className="track-ico"><TrackIcon t={t} /></span>
            <span className="track-n">Track {t.n}</span>
          </div>
          <h3 className="track-title">{t.title}</h3>
          <p className="track-blurb">{t.blurb}</p>
          <div className="track-block">
            <h4>Example projects</h4>
            {detailed ? (
              <ul className="track-modules">{t.modules.map((m) => <li key={m}>{m}</li>)}</ul>
            ) : (
              <p>{t.examples}</p>
            )}
          </div>
          <div className="track-block">
            <h4>Eligible departments</h4>
            <ul className="chips">{t.departments.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
