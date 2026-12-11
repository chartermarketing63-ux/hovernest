type Props = { className?: string; mono?: boolean; wordmark?: boolean };

/** Vector redraw of the Hovernest drone mark. */
export function LogoMark({ className, color = 'currentColor' }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="55 295 915 375" fill={color} aria-hidden="true">
      <defs>
        <mask id="hn-cut" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024">
          <rect width="1024" height="1024" fill="#fff" />
          <rect x="405" y="541" width="216" height="15" rx="7.5" fill="#000" />
          <rect x="405" y="626" width="216" height="15" rx="7.5" fill="#000" />
          <circle cx="549" cy="591" r="9" fill="#000" />
          <circle cx="600" cy="591" r="17" fill="none" stroke="#000" strokeWidth="7" />
        </mask>
      </defs>
      <g stroke={color} strokeLinecap="round" fill="none" strokeWidth="13">
        <path d="M446 331 A93 93 0 0 1 578 331" />
        <path d="M468 353 A62 62 0 0 1 556 353" />
      </g>
      <circle cx="512" cy="397" r="14" />
      <rect x="507" y="397" width="10" height="122" rx="4" />
      {/* rotors */}
      <rect x="60" y="464" width="118" height="22" rx="11" />
      <rect x="232" y="464" width="120" height="22" rx="11" />
      <circle cx="205" cy="475" r="12" />
      <rect x="201" y="480" width="9" height="76" rx="4" />
      <rect x="672" y="464" width="118" height="22" rx="11" />
      <rect x="845" y="464" width="120" height="22" rx="11" />
      <circle cx="817" cy="475" r="12" />
      <rect x="813" y="480" width="9" height="76" rx="4" />
      {/* pods + arms */}
      <rect x="97" y="553" width="222" height="76" rx="26" />
      <rect x="706" y="553" width="222" height="76" rx="26" />
      <rect x="310" y="584" width="48" height="10" rx="4" />
      <rect x="668" y="584" width="48" height="10" rx="4" />
      {/* body */}
      <path mask="url(#hn-cut)" d="M340 652 L358 545 Q363 517 395 517 L630 517 Q662 517 667 545 L685 652 Q687 666 672 666 L353 666 Q338 666 340 652 Z" />
    </svg>
  );
}

export default function Logo({ className, mono, wordmark = true }: Props) {
  return (
    <span className={`logo ${mono ? 'logo--mono' : ''} ${className ?? ''}`}>
      <LogoMark className="logo-mark" />
      {wordmark && <span className="logo-word">HOVERNEST</span>}
    </span>
  );
}
