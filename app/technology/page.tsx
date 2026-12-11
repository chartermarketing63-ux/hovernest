import type { Metadata } from 'next';
import Link from 'next/link';
import DroneViewer from '@/components/DroneViewer';
import Reveal from '@/components/Reveal';
import { IconBattery, IconBox, IconChip, IconCode, IconGear, IconPin, IconRoute, IconShield, IconSnow } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Technology',
  description: 'The Hovernest delivery drone and the system behind it: airframe, cold-chain payload, embedded flight systems, hubs and AI route planning.',
};

const LAYERS = [
  {
    I: IconGear, k: 'Airframe & payload', t: 'Shaped for long, efficient flights.',
    items: [
      { I: IconGear, t: 'Swept-wing airframe', d: 'Long, slender wings carry four rotors on two tandem pods for stable, efficient flight.' },
      { I: IconSnow, t: 'Temperature-controlled box', d: 'A sealed medical payload keeps vaccines, blood and medicines in range.' },
      { I: IconBox, t: 'Payload drop mechanism', d: 'Releases deliveries precisely at the destination, without the drone needing to land.' },
    ],
  },
  {
    I: IconChip, k: 'Electronics & embedded', t: 'Senses, power and reflexes.',
    items: [
      { I: IconChip, t: 'Flight control & sensors', d: 'Sensor fusion and control logic keep the aircraft steady in real-world conditions.' },
      { I: IconBattery, t: 'Battery management', d: 'Health monitoring and power distribution built for heavy daily use.' },
      { I: IconShield, t: 'Failsafe & return-to-base', d: 'If anything looks wrong, the drone knows how to get home safely.' },
    ],
  },
  {
    I: IconCode, k: 'Software & AI', t: 'The brain of the network.',
    items: [
      { I: IconRoute, t: 'Route & weather optimiser', d: 'AI plans every route around weather, terrain and airspace.' },
      { I: IconPin, t: 'Live tracking', d: 'Hospitals and customers follow every delivery, with alerts at each step.' },
      { I: IconCode, t: 'Ground control & fleet', d: 'One dashboard to dispatch, monitor and maintain the whole fleet.' },
    ],
  },
];

export default function TechnologyPage() {
  return (
    <>
      <section className="thero" data-nav-dark>
        <div className="wrap thero-head">
          <p className="eyebrow eyebrow--light">Technology</p>
          <h1 className="display display--md">Meet the drone.</h1>
          <p className="hero-sub">Designed in India for medical-grade delivery. Drag to look around it.</p>
        </div>
        <DroneViewer />
      </section>

      {LAYERS.map((L, li) => (
        <section key={L.k} className={`section ${li % 2 ? 'section--white' : 'section--cream'}`}>
          <div className="wrap layer">
            <Reveal className="layer-head">
              <span className="layer-ico"><L.I /></span>
              <p className="eyebrow">{L.k}</p>
              <h2 className="h2">{L.t}</h2>
            </Reveal>
            <div className="layer-items">
              {L.items.map(({ I, t, d }, i) => (
                <Reveal key={t} className="layer-item" delay={i * 90}>
                  <I className="layer-item-ico" />
                  <h3>{t}</h3>
                  <p>{d}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="section section--dark">
        <div className="wrap split-cta">
          <Reveal>
            <h2 className="h2 h2--light">On the ground: hubs, pads and battery swap.</h2>
            <p className="lead lead--light">Local hubs launch, receive and recharge drones in minutes, so the network keeps moving all day.</p>
          </Reveal>
          <Reveal className="split-cta-actions" delay={100}>
            <Link href="/partner" className="btn btn--light">Bring Hovernest to your city</Link>
            <Link href="/internship" className="btn btn--ghost-light">Help build it: Internship</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
