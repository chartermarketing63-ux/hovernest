import Link from 'next/link';
import HeroScroll from '@/components/HeroScroll';
import Reveal from '@/components/Reveal';
import TrackCards from '@/components/TrackCards';
import FormatStrip from '@/components/FormatStrip';
import PrizeCard from '@/components/PrizeCard';
import EnrollButton from '@/components/EnrollButton';
import { IconBattery, IconBox, IconHospital, IconPill, IconRoute, IconShield, IconSnow, IconVillage, IconArrow } from '@/components/Icons';

const STEPS = [
  { n: '01', t: 'Order', d: 'A hospital, pharmacy or customer places an order in the Hovernest app. We confirm in seconds.' },
  { n: '02', t: 'Fly', d: 'The drone lifts off from a local hub and takes the fastest safe route, planned around weather and obstacles.' },
  { n: '03', t: 'Deliver', d: 'The payload is dropped gently at the destination. The drone flies home, swaps its battery and is ready again.' },
];

const WHO = [
  { I: IconHospital, t: 'Hospitals & blood banks', d: 'Units of blood and critical supplies, between facilities, on demand.' },
  { I: IconPill, t: 'Pharmacies', d: 'Medicines to patients and clinics without the wait for road transport.' },
  { I: IconVillage, t: 'Rural health centres', d: 'Vaccines and essentials to places roads reach slowly, or not at all.' },
  { I: IconBox, t: 'Businesses', d: 'Fast, low-emission delivery for urgent, high-value parcels.' },
];

const TECH = [
  { I: IconSnow, t: 'Temperature-controlled medical box', d: 'Keeps vaccines, blood and medicines in range for the whole flight.' },
  { I: IconRoute, t: 'AI route & weather planning', d: 'Every flight path is optimised for speed, safety and conditions.' },
  { I: IconBattery, t: 'Hubs with battery swap', d: 'Landing pads and swap stations keep the fleet flying all day.' },
  { I: IconShield, t: 'Safety by design', d: 'Failsafes, return-to-base and a DGCA-focused compliance process.' },
];

export default function Home() {
  return (
    <>
      <HeroScroll />

      <section className="section section--cream">
        <div className="wrap">
          <Reveal>
            <p className="statement">
              Roads are slow. Emergencies are not. <span className="muted">Hovernest flies essential supplies straight to the people who need them, across cities, hills and villages.</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream section--tight-top" id="how">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">How it works</p>
            <h2 className="h2">Order. Fly. Deliver.</h2>
          </Reveal>
          <div className="steps">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} className="step" delay={i * 100}>
                <span className="step-n">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap">
          <Reveal className="sec-head sec-head--split">
            <div>
              <p className="eyebrow">Who we serve</p>
              <h2 className="h2">Built for the deliveries that can&apos;t wait.</h2>
            </div>
            <Link href="/partner" className="link-arrow">Become a partner <IconArrow /></Link>
          </Reveal>
          <div className="who">
            {WHO.map(({ I, t, d }, i) => (
              <Reveal key={t} className="who-card" delay={i * 80}>
                <I className="who-ico" />
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark tech-teaser">
        <div className="wrap tech-teaser-grid">
          <Reveal className="tech-teaser-copy">
            <p className="eyebrow eyebrow--light">Technology</p>
            <h2 className="h2 h2--light">One aircraft. A whole system behind it.</h2>
            <p className="lead lead--light">Airframe, electronics and software designed together, so every delivery is fast, cold-chain safe and tracked end to end.</p>
            <Link href="/technology" className="btn btn--light">See the technology</Link>
          </Reveal>
          <div className="tech-list">
            {TECH.map(({ I, t, d }, i) => (
              <Reveal key={t} className="tech-item" delay={i * 80}>
                <I className="tech-ico" />
                <div><h3>{t}</h3><p>{d}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream" id="internship">
        <div className="wrap">
          <Reveal className="sec-head sec-head--center">
            <p className="eyebrow">Hovernest Internship · For college students</p>
            <h2 className="h1">One Internship. Three Tracks.</h2>
            <p className="lead">Pick the track that fits your department and build one real module of our drone delivery system, on your own.</p>
          </Reveal>
          <FormatStrip />
          <TrackCards />
          <Reveal className="intern-cta">
            <PrizeCard />
            <div className="intern-cta-actions">
              <EnrollButton label="Apply Now" />
              <Link href="/internship" className="link-arrow">Full details <IconArrow /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--white goal">
        <div className="wrap goal-grid">
          <Reveal><span className="goal-year">2030</span></Reveal>
          <Reveal className="goal-copy" delay={120}>
            <h2 className="h2">India&apos;s largest drone delivery partner.</h2>
            <p className="lead">That is the goal. We&apos;re looking for hospitals, health systems, governments and businesses ready to fly with us.</p>
            <Link href="/partner" className="btn btn--primary">Partner with Us</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
