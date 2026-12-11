import { INTERNSHIP } from '@/lib/site';
import { IconTrophy } from './Icons';

export default function PrizeCard() {
  return (
    <div className="prize">
      <div className="prize-glow" aria-hidden />
      <IconTrophy className="prize-ico" />
      <div className="prize-main">
        <span className="prize-label">Overall winner&apos;s prize</span>
        <span className="prize-amt">{INTERNSHIP.prize}</span>
      </div>
      <ul className="prize-extras">
        {INTERNSHIP.prizeExtras.map((x) => <li key={x}>+ {x}</li>)}
        <li className="prize-small">One winner per track, plus one overall winner</li>
      </ul>
    </div>
  );
}
