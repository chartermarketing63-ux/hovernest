import type { Metadata } from 'next';
import PartnerForm from './PartnerForm';

export const metadata: Metadata = { title: 'Partner with Us', description: 'Bring Hovernest drone delivery to your hospital, health network, city or business.' };

export default function PartnerPage() {
  return (
    <section className="phero phero--form">
      <div className="wrap partner-grid">
        <div>
          <p className="eyebrow">Partner with Us</p>
          <h1 className="display display--md display--dark">Let&apos;s get your deliveries in the air.</h1>
          <p className="lead">Hospitals, blood banks, pharmacies, state health departments and businesses: tell us what you need to move, and we&apos;ll design a network around it.</p>
          <ul className="partner-points">
            <li>Medical deliveries with temperature control</li>
            <li>Hub, landing pad and battery-swap setup</li>
            <li>Live tracking for your team</li>
          </ul>
        </div>
        <PartnerForm />
      </div>
    </section>
  );
}
