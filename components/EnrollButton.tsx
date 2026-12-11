import { RAZORPAY_URL, INTERNSHIP } from '@/lib/site';
import { IconArrow } from './Icons';

type Props = { label?: string; className?: string; showPrice?: boolean; variant?: 'primary' | 'light' };

/** The single conversion action on the site: opens the Razorpay payment page. */
export default function EnrollButton({ label = 'Enroll Now', className = '', showPrice = true, variant = 'primary' }: Props) {
  const href = RAZORPAY_URL || '/internship#enroll';
  const external = Boolean(RAZORPAY_URL);
  return (
    <a
      href={href}
      className={`btn btn--${variant} btn--enroll ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      data-cta="enroll"
    >
      <span>{label}{showPrice ? ` — ${INTERNSHIP.price}` : ''}</span>
      <IconArrow className="btn-ico" />
    </a>
  );
}
