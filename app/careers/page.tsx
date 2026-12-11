import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import EnrollButton from '@/components/EnrollButton';
import FormatStrip from '@/components/FormatStrip';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Careers', description: 'Build drone delivery for India with Hovernest. Internships for college students and full-time roles.' };

export default function CareersPage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <p className="eyebrow">Careers</p>
          <h1 className="display display--md display--dark">Do the most meaningful engineering of your life.</h1>
          <p className="lead">Every module we build ends up carrying something that matters to someone.</p>
        </div>
      </section>
      <section className="section section--white">
        <div className="wrap career-feature">
          <Reveal className="career-feature-copy">
            <p className="eyebrow">For college students</p>
            <h2 className="h2">The Hovernest Drone Internship</h2>
            <p className="lead">Three tracks: Hardware & Design, Electronics & Embedded, and Software & AI. One real module, built by you.</p>
            <FormatStrip />
            <div className="btn-row">
              <EnrollButton label="Apply Now" />
              <Link href="/internship" className="btn btn--ghost">Learn more</Link>
            </div>
          </Reveal>
          <Reveal className="career-feature-img" delay={100}>
            <img src="/creatives/desk-white.webp" alt="Hovernest drone internship" loading="lazy" />
          </Reveal>
        </div>
      </section>
      <section className="section section--cream">
        <div className="wrap split-cta split-cta--light">
          <Reveal>
            <h2 className="h2">Full-time roles</h2>
            <p className="lead">We&apos;re growing across aerospace, embedded, software and operations. Send your CV and a line on what you want to build.</p>
          </Reveal>
          <Reveal className="split-cta-actions" delay={100}>
            <a className="btn btn--primary" href={`mailto:${SITE.email}?subject=Careers%20at%20Hovernest`}>Send your CV</a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
