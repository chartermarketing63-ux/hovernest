import type { Metadata } from 'next';
import Link from 'next/link';
import { ARTICLE } from '@/lib/content';

export const metadata: Metadata = { title: ARTICLE.title, description: ARTICLE.dek };

export default function Article() {
  return (
    <article className="article">
      <header className="phero">
        <div className="wrap article-head">
          <p className="eyebrow"><Link href="/journal/ai-flight-controllers">Journal</Link> · {ARTICLE.category}</p>
          <h1 className="mega mega--xl">{ARTICLE.title}</h1>
          <p className="body-l">{ARTICLE.dek}</p>
          <p className="article-by">{ARTICLE.author}, {ARTICLE.authorRole} · {ARTICLE.date} · {ARTICLE.read}</p>
        </div>
      </header>
      <div className="article-hero wrap"><img src={ARTICLE.image} alt="NeuroFC flight controller" /></div>
      <div className="wrap article-body">
        {ARTICLE.body.map((b, i) =>
          'h' in b ? <h2 key={i}>{b.h}</h2> : 'q' in b ? <blockquote key={i}>{b.q}</blockquote> : <p key={i}>{b.p}</p>,
        )}
        <div className="article-tags"><span>AI</span><span>NeuroFC</span><span>Flight Control</span></div>
        <Link href="/technology" className="btn btn--primary">Explore NeuroFC</Link>
      </div>
    </article>
  );
}
