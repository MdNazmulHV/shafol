import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BASE } from '@/src/lib/hub';
import { ARTICLES } from '@/src/data/diary';
import { hubImage, ogImages } from '@/src/lib/images';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = ARTICLES.find((a) => a.slug === params.slug);
  if (!article) return { title: 'Story not found | Unseen Japan' };
  const image = hubImage(`diary-${article.slug}`);
  return {
    title: `${article.title} | Unseen Japan`,
    description: article.excerpt,
    alternates: { canonical: `${BASE}/blog/${article.slug}` },
    openGraph: {
      title: article.title, description: article.excerpt,
      url: `${BASE}/blog/${article.slug}`, type: 'article', siteName: 'Unseen Japan',
      publishedTime: article.date, images: ogImages(image),
    },
  };
}

export default function BlogArticlePage({ params }: { params: { slug: string } }) {
  const article = ARTICLES.find((a) => a.slug === params.slug);
  if (!article) notFound();
  const others = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  return (
    <HubShell>
      <HubHero eyebrow={`${article.category} · ${article.lang === 'bn' ? 'বাংলা' : 'English'}`}
        title={article.title} sub={article.excerpt}
        crumbs={[{ label: 'Home', href: `${BASE}/` }, { label: 'Blog', href: `${BASE}/blog` }, { label: article.category }]}
        image={hubImage(`diary-${article.slug}`)} imageAlt={article.title} />
      <HubSection no="✎" eyebrow={`${article.date} · ${article.readMins} min read`} title="The story">
        <div className="article-body" style={{ maxWidth: 760 }}>
          {article.body.map((para, i) => <p key={i}>{para}</p>)}
        </div>
      </HubSection>
      <HubSection no="02" eyebrow="Keep reading" title="More from the diary" alt>
        <div className="grid grid-3">
          {others.map((a) => (
            <a key={a.id} className="card" href={`${BASE}/blog/${a.slug}`} style={{ display: 'block', height: '100%' }}>
              <div className="card-body">
                <span className="tag">{a.category}</span>{' '}
                <span className="tag tag-indigo">{a.lang === 'bn' ? 'বাংলা' : 'English'}</span>
                <h3 style={{ margin: '10px 0 6px', fontSize: '1.15rem' }}>{a.title}</h3>
                <p className="small muted">{a.excerpt}</p>
                <p className="small muted" style={{ marginTop: 12 }}>{a.date} · {a.readMins} min read</p>
              </div>
            </a>
          ))}
        </div>
        <p className="small muted" style={{ marginTop: 22 }}><a href={`${BASE}/blog`}><b>← All stories</b></a></p>
      </HubSection>
    </HubShell>
  );
}
