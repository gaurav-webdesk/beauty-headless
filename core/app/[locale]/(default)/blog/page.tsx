import type { Metadata } from 'next';
import Link from 'next/link';
import { setRequestLocale } from 'next-intl/server';

import { listCmsPosts } from '~/lib/cms';

import '../_styles/beauty-tokens.css';
import './blog.css';
import { BlogCardImage } from './blog-card-image';

interface Props {
  params: Promise<{ locale: string }>;
}

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Beauty tips, tutorials, and stories from Vellum.',
};

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;

  setRequestLocale(locale);

  let posts: Awaited<ReturnType<typeof listCmsPosts>> = [];

  try {
    posts = await listCmsPosts();
  } catch {
    // CMS unreachable — render empty state.
  }

  return (
    <>
      <section className="beauty-pagehero">
        <div className="beauty-pagehero__veil" />
        <div className="beauty-pagehero__inner">
          <div>
            <p className="beauty-pagehero__eyebrow">Journal</p>
            <h1 className="beauty-pagehero__heading">
              Beauty <em>Stories</em>
            </h1>
          </div>
          <p className="beauty-pagehero__lede">
            Tips, tutorials, and behind-the-scenes stories from the Vellum team.
          </p>
        </div>
      </section>

      <section className="beauty-blog-grid">
        {posts.length === 0 ? (
          <p className="beauty-blog-grid__empty">No posts published yet — check back soon.</p>
        ) : (
          <ul className="beauty-blog-grid__list">
            {posts.map((post) => (
              <li key={post.id} className="beauty-blog-card">
                <BlogCardImage
                  href={`/blog/${post.slug}`}
                  src={post.featured_image_url}
                  alt={post.title}
                />
                <div className="beauty-blog-card__body">
                  {post.published_at ? (
                    <time className="beauty-blog-card__date" dateTime={post.published_at}>
                      {new Date(post.published_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </time>
                  ) : null}
                  <h2 className="beauty-blog-card__title">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  {post.excerpt ? (
                    <p className="beauty-blog-card__excerpt">{post.excerpt}</p>
                  ) : null}
                  <Link href={`/blog/${post.slug}`} className="beauty-blog-card__cta">
                    Read more
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
