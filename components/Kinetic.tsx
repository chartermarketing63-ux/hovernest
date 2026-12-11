'use client';
import { useScrollProgress, clamp } from '@/lib/useScroll';

type Token = string | { img: string; alt: string };

/** Huge uppercase statement that lights up word by word, with inline image pills. */
export default function Kinetic({ lines }: { lines: Token[][] }) {
  const [ref, p] = useScrollProgress<HTMLElement>();
  const flat = lines.flat();
  let i = 0;
  return (
    <section ref={ref} className="kinetic" aria-label={flat.filter((t) => typeof t === 'string').join(' ')}>
      <div className="kinetic-sticky">
        <p className="kinetic-text" aria-hidden>
          {lines.map((line, li) => (
            <span className="kinetic-line" key={li}>
              {line.map((tok) => {
                const idx = i++;
                const t = clamp((p * 1.25 - idx / flat.length) * flat.length * 0.9);
                if (typeof tok === 'string') {
                  return <span key={idx} className="kinetic-word" style={{ opacity: 0.1 + t * 0.9 }}>{tok} </span>;
                }
                return (
                  <span key={idx} className="kinetic-img" style={{ transform: `scale(${0.4 + t * 0.6})`, opacity: t }}>
                    <img src={tok.img} alt={tok.alt} />
                  </span>
                );
              })}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
