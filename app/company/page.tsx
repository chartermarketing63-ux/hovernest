import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = { title: 'Company', description: "Hovernest is building India's drone delivery network. Our goal: India's largest drone delivery partner by 2030." };

const VALUES = [
  { t: 'People first', d: 'Every flight exists to get something important to someone who needs it.' },
  { t: 'Safety, always', d: 'We design for failure, test relentlessly and work closely with regulators.' },
  { t: 'Built in India', d: 'Designed and engineered here, for Indian geography, weather and scale.' },
  { t: 'Grow talent', d: 'We bring students into real engineering work, early.' },
];

export default function CompanyPage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <p className="eyebrow">Company</p>
          <h1 className="display display--md display--dark">We&apos;re building the sky&apos;s delivery network for India.</h1>
        </div>
      </section>
      <section className="section section--white">
        <div className="wrap two-col">
          <Reveal><h2 className="h2">Our mission</h2></Reveal>
          <Reveal delay={100}>
            <p className="lead">Make essential deliveries fast, reliable and reachable for every Indian, starting with healthcare. Blood, vaccines and medicines shouldn&apos;t depend on traffic or terrain.</p>
          </Reveal>
        </div>
        <div className="wrap two-col">
          <Reveal><h2 className="h2">Our goal</h2></Reveal>
          <Reveal delay={100}>
            <p className="lead">Become India&apos;s largest drone delivery partner by 2030, working with hospitals, health systems, governments and businesses across the country.</p>
          </Reveal>
        </div>
      </section>
      <section className="section section--cream">
        <div className="wrap">
          <Reveal className="sec-head"><p className="eyebrow">What we value</p><h2 className="h2">How we work.</h2></Reveal>
          <div className="values">
            {VALUES.map((v, i) => (
              <Reveal key={v.t} className="value" delay={i * 80}><h3>{v.t}</h3><p>{v.d}</p></Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--white">
        <div className="wrap split-cta split-cta--light">
          <Reveal><h2 className="h2">Fly with us.</h2><p className="lead">Partners, talent and investors: we&apos;d love to hear from you.</p></Reveal>
          <Reveal className="split-cta-actions" delay={100}>
            <Link href="/partner" className="btn btn--primary">Partner with Us</Link>
            <Link href="/careers" className="btn btn--ghost">Careers</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
