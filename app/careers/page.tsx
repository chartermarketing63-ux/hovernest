import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import EnrollButton from '@/components/EnrollButton';
import FormatStrip from '@/components/FormatStrip';
import { CAREERS } from '@/lib/content';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Careers',
  description: "Join Hovernest in Chennai: drone systems, AI/ML, embedded and full-stack roles building India's next aerospace company.",
};

export default function CareersPage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <p className="eyebrow">Careers at Hovernest</p>
          <h1 className="mega mega--xxl">Real hardware.<br />Real autonomy.<br />Real impact.</h1>
          <p className="body-l">Join a team building India&apos;s next aerospace company: AI-native drones, flight software and autonomous systems engineering.</p>
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow">How we work</p><h2 className="mega mega--xl">Small by choice.<br />High leverage by design.</h2></Reveal>
          <div className="cards4">
            {CAREERS.how.map((h, i) => (
              <Reveal key={h.t} className="card" delay={i * 70}><span className="card-n">0{i + 1}</span><h3>{h.t}</h3><p>{h.d}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream" id="roles">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow">Open positions</p><h2 className="mega mega--xl">Build something<br />that flies.</h2></Reveal>
          <div className="roles">
            {CAREERS.roles.map((r) => (
              <Reveal key={r.t} className="role">
                <div>
                  <h3>{r.t}</h3>
                  <p className="role-meta">{r.team} · {r.loc} · {r.type}</p>
                  {r.d && <p className="body-s">{r.d}</p>}
                </div>
                <a className="btn btn--ghost btn--sm" href={`mailto:${SITE.careersEmail}?subject=${encodeURIComponent('Application: ' + r.t)}`}>Apply now</a>
              </Reveal>
            ))}
          </div>
          <p className="body-s roles-note">Don&apos;t see a matching role? Send your resume, portfolio and a short note on what draws you to autonomous flight to <a href={`mailto:${SITE.careersEmail}`}>{SITE.careersEmail}</a>. We respond within five business days.</p>
        </div>
      </section>

      <section className="section section--dark">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow eyebrow--light">Hiring process</p><h2 className="mega mega--xl mega--light">Four steps.<br />No mazes.</h2></Reveal>
          <ol className="pathway pathway--4">
            {CAREERS.process.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 70}><span className="pathway-n">0{i + 1}</span><h3>{s.t}</h3><p>{s.d}</p></Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--white">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow">Why Hovernest</p><h2 className="mega mega--xl">What the work<br />comes with.</h2></Reveal>
          <div className="perks">
            {CAREERS.perks.map((p, i) => <Reveal key={p.t} className="perk" delay={(i % 3) * 70}><h3>{p.t}</h3><p>{p.d}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="wrap career-feature">
          <Reveal className="career-feature-copy">
            <p className="eyebrow">Still studying?</p>
            <h2 className="mega">The Hovernest Drone Internship is open.</h2>
            <p className="body-m">Three tracks: Hardware &amp; Design, Electronics &amp; Embedded, and Software &amp; AI. One real module, built by you.</p>
            <FormatStrip />
            <div className="btn-row">
              <EnrollButton label="Apply Now" />
              <Link href="/internship" className="btn btn--ghost">Learn more</Link>
            </div>
          </Reveal>
          <Reveal className="career-feature-img" delay={100}><img src="/creatives/desk-white.webp" alt="Hovernest drone internship" loading="lazy" /></Reveal>
        </div>
      </section>
    </>
  );
}
