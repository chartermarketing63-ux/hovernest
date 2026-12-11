'use client';
import { useEffect, useRef, useState } from 'react';
import { SITE } from '@/lib/site';

const TYPES = ['Pilot Program', 'Request a Demo', 'Product Quote', 'Partnership', 'Careers / Internship', 'Technical Support', 'Other'];
const TIMELINES = ['Immediate (0–1 month)', 'Short-term (1–3 months)', 'Medium-term (3–6 months)', 'Long-term (6+ months)'];

export default function PartnerForm() {
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    // prefill from links like /partner?type=Product%20Quote&product=...
    const q = new URLSearchParams(window.location.search);
    const f = formRef.current;
    if (!f) return;
    const type = q.get('type');
    if (type && TYPES.includes(type)) (f.elements.namedItem('type') as HTMLSelectElement).value = type;
    const product = q.get('product');
    if (product) (f.elements.namedItem('message') as HTMLTextAreaElement).value = `I'd like a quote for: ${product}\n\n`;
  }, []);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const labels: Record<string, string> = { name: 'Full name', email: 'Email', org: 'Company / Organisation', type: 'Inquiry type', timeline: 'Deployment timeline', message: 'Message' };
    const body = Object.entries(labels).map(([k, l]) => `${l}: ${f.get(k) ?? ''}`).join('\n');
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`${f.get('type')} — ${f.get('org') || f.get('name')}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <form ref={formRef} className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>Full name<input name="name" required autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <label>Company / Organisation<input name="org" autoComplete="organization" /></label>
      <div className="form-row">
        <label>Inquiry type
          <select name="type" defaultValue="Pilot Program">{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
        <label>Deployment timeline
          <select name="timeline" defaultValue={TIMELINES[1]}>{TIMELINES.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
      </div>
      <label>Your message<textarea name="message" rows={5} /></label>
      <button className="btn btn--primary btn--block" type="submit">Send message</button>
      {sent && <p className="form-note">Your email app should open with the details filled in. If it doesn&apos;t, write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>}
    </form>
  );
}
