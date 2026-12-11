import { INTERNSHIP } from '@/lib/site';
import { IconCal, IconLaptop, IconRupee, IconUser } from './Icons';

export default function FormatStrip({ light = false }: { light?: boolean }) {
  const items = [
    { I: IconLaptop, t: INTERNSHIP.mode },
    { I: IconCal, t: INTERNSHIP.duration },
    { I: IconRupee, t: INTERNSHIP.price },
    { I: IconUser, t: INTERNSHIP.format },
  ];
  return (
    <ul className={`format ${light ? 'format--light' : ''}`}>
      {items.map(({ I, t }) => (
        <li key={t}><I className="format-ico" /><span>{t}</span></li>
      ))}
    </ul>
  );
}
