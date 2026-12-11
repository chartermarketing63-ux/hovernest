'use client';
import { useScrollProgress, stepOf } from '@/lib/useScroll';

type Story = { title: string[]; body: string; image: string; alt: string };

/** Zipline-style pinned block: image left, big headline right, swapping as you scroll. */
export default function PinnedStories({ eyebrow, stories }: { eyebrow?: string; stories: Story[] }) {
  const [ref, p] = useScrollProgress<HTMLElement>();
  const active = stepOf(p, stories.length);
  return (
    <section ref={ref} className="stories" style={{ height: `${stories.length * 100 + 40}vh` }}>
      <div className="stories-sticky">
        <div className="wrap stories-grid">
          <div className="stories-media">
            {stories.map((s, i) => (
              <img key={s.image} src={s.image} alt={s.alt} className={i === active ? 'is-on' : ''} loading={i ? 'lazy' : 'eager'} />
            ))}
          </div>
          <div className="stories-copy">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <div className="stories-titles">
              {stories.map((s, i) => (
                <div key={i} className={`stories-item ${i === active ? 'is-on' : i < active ? 'is-past' : ''}`} aria-hidden={i !== active}>
                  <h2 className="mega">{s.title.map((l) => <span key={l}>{l}<br /></span>)}</h2>
                  <p className="body-l">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="stories-rail" aria-hidden><span style={{ transform: `scaleY(${p})` }} /></div>
        </div>
      </div>
    </section>
  );
}
