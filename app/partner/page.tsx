import type { Metadata } from 'next';
import PartnerForm from './PartnerForm';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Partner with Us',
  description: 'Talk to the Hovernest engineering team about pilot programmes, drone deployments, product quotes and partnerships.',
};

export default function PartnerPage() {
  return (
    <section className="phero phero--form">
      <div className="wrap partner-grid">
        <div>
          <p className="eyebrow">Partner with Us</p>
          <h1 className="mega mega--xxl">Let&apos;s get your deliveries in the air.</h1>
          <p className="body-l">Pilot programmes, drone deployments or AI flight systems: talk directly with our engineering team. We reply within 24–48 hours.</p>
          <div className="contact-info">
            <div><h4>Email</h4><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
            <div><h4>Office</h4><p>{SITE.address.map((l) => <span key={l}>{l}<br /></span>)}</p><a href={SITE.mapsUrl} target="_blank" rel="noopener">Open in Maps</a></div>
            <div><h4>Hours</h4><p>{SITE.hours.map(([d, h]) => <span key={d}>{d}: {h}<br /></span>)}</p></div>
          </div>
        </div>
        <PartnerForm />
      </div>
    </section>
  );
}
