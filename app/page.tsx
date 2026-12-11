import Link from 'next/link';
import HeroScroll from '@/components/HeroScroll';
import Kinetic from '@/components/Kinetic';
import PinnedStories from '@/components/PinnedStories';
import LogoStrip from '@/components/LogoStrip';
import HowItWorks from '@/components/HowItWorks';
import WhyDiamonds from '@/components/WhyDiamonds';
import Reveal from '@/components/Reveal';
import TrackCards from '@/components/TrackCards';
import FormatStrip from '@/components/FormatStrip';
import PrizeCard from '@/components/PrizeCard';
import EnrollButton from '@/components/EnrollButton';
import { IconArrow } from '@/components/Icons';
import { USE_CASES, NEUROFC, HERO_SPECS, ARTICLE } from '@/lib/content';

export default function Home() {
  return (
    <>
      <HeroScroll />

      <div className="arch" aria-hidden />
      <Kinetic
        lines={[
          ['Delivery', 'that', { img: '/images/site/medical_delivery.webp', alt: '' }],
          ['reaches', 'every'],
          [{ img: '/images/site/landing_pad.webp', alt: '' }, 'corner', 'of'],
          ['India.'],
        ]}
      />

      <PinnedStories eyebrow="One architecture. Every frontier." stories={USE_CASES} />

      <LogoStrip />

      <HowItWorks />

      <section className="band">
        <div className="band-glow" aria-hidden />
        <div className="wrap band-inner">
          <Reveal><h2 className="mega mega--xl mega--light">Hours become<br />minutes.</h2></Reveal>
          <Reveal className="band-foot" delay={100}>
            <ul className="specs">
              {HERO_SPECS.map((s) => (
                <li key={s.l}><b>{s.v}<small>{s.u}</small></b><span>{s.l}</span></li>
              ))}
            </ul>
            <Link href="/partner" className="btn btn--light">Partner with Us</Link>
          </Reveal>
        </div>
      </section>

      <WhyDiamonds />

      <section className="section section--cream">
        <div className="wrap nfc">
          <Reveal className="nfc-media"><img src="/images/site/neurofc_board.webp" alt="NeuroFC flight controller board" loading="lazy" /></Reveal>
          <Reveal className="nfc-copy" delay={100}>
            <p className="eyebrow">NeuroFC</p>
            <h2 className="mega">The flight controller that thinks ahead.</h2>
            <p className="body-m">NeuroFC replaces single-loop PID logic with a layered decision architecture: parallel perception, world-modelling and contingency threads that respond to adversarial inputs in under 20 milliseconds.</p>
            <ul className="stats">
              {NEUROFC.stats.map((s) => <li key={s.l}><b>{s.v}</b><span>{s.l}</span></li>)}
            </ul>
            <ul className="nfc-how">
              {NEUROFC.how.map((h) => <li key={h.t}><strong>{h.t}</strong><span>{h.d}</span></li>)}
            </ul>
            <Link href="/technology" className="link-arrow">Explore the technology <IconArrow /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--white" id="internship">
        <div className="wrap">
          <Reveal className="sec-head sec-head--center">
            <p className="eyebrow">Hovernest Internship · For college students</p>
            <h2 className="mega mega--xl">One Internship.<br />Three Tracks.</h2>
            <p className="body-l">Pick the track that fits your department and build one real module of our drone delivery system, on your own.</p>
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

      <section className="section section--cream">
        <div className="wrap">
          <Reveal className="sec-head sec-head--split">
            <h2 className="mega">From the journal</h2>
          </Reveal>
          <Reveal>
            <Link href={`/journal/${ARTICLE.slug}`} className="journal-card">
              <div className="journal-media"><img src={ARTICLE.image} alt="" loading="lazy" /></div>
              <div className="journal-copy">
                <p className="eyebrow">{ARTICLE.category} · {ARTICLE.read}</p>
                <h3 className="mega mega--sm">{ARTICLE.title}</h3>
                <p className="body-m">{ARTICLE.dek}</p>
                <span className="link-arrow">Read article <IconArrow /></span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--white goal">
        <div className="wrap goal-grid">
          <Reveal><span className="goal-year">2030</span></Reveal>
          <Reveal className="goal-copy" delay={120}>
            <h2 className="mega">India&apos;s largest drone delivery partner.</h2>
            <p className="body-m">That is the goal. Start with a pilot programme: integrate it into your operations, evaluate the outcomes, and scale with confidence. Our team confirms a deployment timeline within five days.</p>
            <div className="btn-row">
              <Link href="/partner" className="btn btn--primary">Request a consultation</Link>
              <Link href="/technology#platforms" className="btn btn--ghost">See the platforms</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
