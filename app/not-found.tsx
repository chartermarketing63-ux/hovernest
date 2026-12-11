import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="phero"><div className="wrap">
      <p className="eyebrow">404</p>
      <h1 className="display display--md display--dark">This page flew off course.</h1>
      <Link href="/" className="btn btn--primary">Back home</Link>
    </div></section>
  );
}
