import { APPLY_URL, INTERNSHIP } from '@/lib/site';
import { IconArrow } from './Icons';

type Props = { label?: string; className?: string; showPrice?: boolean; variant?: 'primary' | 'light' };

/** The single conversion action on the site: opens the internship application form. */
export default function EnrollButton({ label = 'Apply Now', className = '', showPrice = true, variant = 'primary' }: Props) {
  return (
    <a
      href={APPLY_URL}
      className={`btn btn--${variant} btn--enroll ${className}`}
      target="_blank"
      rel="noopener"
      data-cta="enroll"
    >
      <span>{label}{showPrice ? ` — ${INTERNSHIP.price}` : ''}</span>
      <IconArrow className="btn-ico" />
    </a>
  );
}
