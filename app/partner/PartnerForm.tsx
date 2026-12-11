'use client';
import { useState } from 'react';
import { SITE } from '@/lib/site';

export default function PartnerForm() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = ['name', 'org', 'type', 'city', 'phone', 'message']
      .map((k) => `${k[0].toUpperCase() + k.slice(1)}: ${f.get(k) ?? ''}`)
      .join('\n');
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Partnership enquiry — ' + (f.get('org') || ''))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <form className="form" onSubmit={onSubmit}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Organisation<input name="org" required autoComplete="organization" /></label>
      <label>Type
        <select name="type" defaultValue="Hospital / health system">
          <option>Hospital / health system</option>
          <option>Blood bank</option>
          <option>Pharmacy</option>
          <option>Government</option>
          <option>Business / logistics</option>
          <option>Investor</option>
          <option>Other</option>
        </select>
      </label>
      <div className="form-row">
        <label>City<input name="city" autoComplete="address-level2" /></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
      </div>
      <label>What do you need to deliver?<textarea name="message" rows={4} /></label>
      <button className="btn btn--primary btn--block" type="submit">Send enquiry</button>
      {sent && <p className="form-note">Your email app should open with the details. If not, write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>}
    </form>
  );
}
