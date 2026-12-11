import type { Metadata } from 'next';
import VideoBlock from '@/components/VideoBlock';
import EnrollButton from '@/components/EnrollButton';
import FormatStrip from '@/components/FormatStrip';
import PrizeCard from '@/components/PrizeCard';
import TrackCards from '@/components/TrackCards';
import Reveal from '@/components/Reveal';
import StickyEnroll from '@/components/StickyEnroll';
import { IconCheck, IconShield } from '@/components/Icons';
import { INTERNSHIP, JUDGING, TRACKS, RAZORPAY_URL, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Drone Internship for College Students — ₹3,999',
  description: 'A 1-month online drone internship in three tracks: Hardware & Design, Electronics & Embedded, Software & AI. Individual project. Overall winner gets ₹10,000, a mystery gift and a drone named after them.',
};

const STEPS = [
  { t: 'Enroll', d: `Pay ${INTERNSHIP.price} securely via Razorpay and pick your track.` },
  { t: 'Get your module', d: 'You receive a module brief for your track. One module, one student.' },
  { t: 'Build for 4 weeks', d: 'Work online, on your own schedule, following the same 4-week plan as every intern.' },
  { t: 'Present & get judged', d: 'Submit your work. The best project in each track wins, plus one overall winner.' },
];

const FAQ = [
  { q: 'Who can apply?', a: 'College students from any branch listed in the three tracks. If your department is not listed, pick the track closest to the work you want to do.' },
  { q: 'Is it online?', a: 'Yes. The full internship is online and runs for 1 month.' },
  { q: 'Do I work in a team?', a: 'No. Every student works individually on one module, so your project is entirely yours to present.' },
  { q: 'What does it cost?', a: `${INTERNSHIP.price}, one time. Payment is processed securely by Razorpay.` },
  { q: 'How are winners chosen?', a: `Projects are judged on ${JUDGING.map((j) => j.toLowerCase()).join(', ')}, adapted to each track. There is one winner per track, plus an overall winner who gets ${INTERNSHIP.prize}, a mystery gift and a drone named after them.` },
  { q: 'Who owns the work?', a: 'All designs and code created in the internship belong to Hovernest. Every student signs the internship agreement before starting.' },
  { q: 'Which track should I pick?', a: 'Mechanical, aerospace and related branches usually pick Hardware & Design. ECE, EEE, instrumentation and robotics pick Electronics & Embedded. CSE, IT, AI/ML, data science and cybersecurity pick Software & AI.' },
];

export default function InternshipPage() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <section className="ihero" data-nav-dark>
        <div className="ihero-bg" aria-hidden />
        <div className="wrap ihero-grid">
          <div className="ihero-copy">
            <p className="eyebrow eyebrow--light">Drone internship for college students</p>
            <h1 className="mega mega--xxl mega--light">Build real drones.<br /><span className="grad">In one month.</span></h1>
            <p className="hero-sub">Work on a real module of India&apos;s drone delivery system: hardware, electronics or AI. Online, individual, and judged by the Hovernest team.</p>
            <div className="btn-row">
              <EnrollButton variant="light" />
              <a href="#tracks" className="btn btn--ghost-light">See the 3 tracks</a>
            </div>
            <FormatStrip light />
          </div>
          <div className="ihero-media">
            <VideoBlock />
            <div className="ihero-prize-pill">
              <span>Overall winner</span><strong>{INTERNSHIP.prize}</strong><span>+ mystery gift + a drone named after you</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cream" id="tracks">
        <div className="wrap">
          <Reveal className="sec-head sec-head--center">
            <p className="eyebrow">Choose your track</p>
            <h2 className="mega mega--xl">One Internship. Three Tracks.</h2>
            <p className="body-l">Every student works individually on one module. Here&apos;s what you could build.</p>
          </Reveal>
          <TrackCards detailed />
        </div>
      </section>

      <section className="section section--dark">
        <div className="wrap prize-section">
          <Reveal className="sec-head">
            <p className="eyebrow eyebrow--light">The prize</p>
            <h2 className="mega mega--xl mega--light">Win {INTERNSHIP.prize}.<br />And a drone with your name on it.</h2>
          </Reveal>
          <Reveal delay={100}><PrizeCard /></Reveal>
          <Reveal className="judging" delay={180}>
            <h3>How projects are judged</h3>
            <ul>{JUDGING.map((j) => <li key={j}>{j}</li>)}</ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">How it works</p>
            <h2 className="mega">From enrolment to presentation in 4 weeks.</h2>
          </Reveal>
          <ol className="timeline">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 90}>
                <span className="timeline-n">{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--cream">
        <div className="wrap">
          <Reveal className="sec-head sec-head--center">
            <p className="eyebrow">Don&apos;t just study the future</p>
            <h2 className="mega">Build it.</h2>
          </Reveal>
          <div className="gallery-grid">
            {['build-it', 'lab-dark', 'what-if'].map((g, i) => (
              <Reveal key={g} className="gallery-item" delay={i * 90}>
                <img src={`/creatives/${g}.webp`} alt="Hovernest drone internship" loading="lazy" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white" id="faq">
        <div className="wrap faq-wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">Questions</p>
            <h2 className="mega">Good to know.</h2>
          </Reveal>
          <div className="faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark enroll" id="enroll">
        <div className="wrap enroll-grid">
          <Reveal>
            <p className="eyebrow eyebrow--light">Enroll</p>
            <h2 className="mega mega--xl mega--light">Your seat is {INTERNSHIP.price}.</h2>
            <ul className="checks">
              <li><IconCheck /> 1-month online internship</li>
              <li><IconCheck /> One real module of the Hovernest system, built by you</li>
              <li><IconCheck /> Three tracks: {TRACKS.map((t) => t.short).join(' · ')}</li>
              <li><IconCheck /> Compete for {INTERNSHIP.prize}, a mystery gift and a drone named after you</li>
            </ul>
          </Reveal>
          <Reveal className="enroll-card" delay={120}>
            <span className="enroll-price">{INTERNSHIP.price}</span>
            <span className="enroll-sub">One-time fee · {INTERNSHIP.mode} · {INTERNSHIP.duration}</span>
            <EnrollButton showPrice={false} className="btn--block btn--lg" />
            {!RAZORPAY_URL && (
              <p className="enroll-soon">Online payment opens shortly. To reserve a seat now, email <a href={`mailto:${SITE.email}?subject=Internship%20enrolment`}>{SITE.email}</a>.</p>
            )}
            <p className="enroll-secure"><IconShield /> Secure payment by Razorpay · UPI, cards, netbanking</p>
            <p className="enroll-fine">Designs and code belong to Hovernest. Agreement required.</p>
          </Reveal>
        </div>
      </section>
      <StickyEnroll />
    </>
  );
}
