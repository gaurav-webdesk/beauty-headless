import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';

import { getCmsPostBySlug, listCmsPosts } from '~/lib/cms';

import '../../_styles/beauty-tokens.css';
import '../../pages/[slug]/cms-page.css';

interface Props {
  params: Promise<{ locale: string; blogId: string }>;
}

export async function generateStaticParams() {
  try {
    const posts = await listCmsPosts();

    return posts.map((post) => ({ blogId: post.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { blogId } = await params;
  const post = await getCmsPostBySlug(blogId);

  if (!post) return {};

  return {
    title: post.seo_title ?? post.title,
    description: post.seo_description ?? undefined,
    robots: post.robots ?? undefined,
    openGraph: {
      title: post.seo_title ?? post.title,
      description: post.og_description ?? post.seo_description ?? undefined,
      images: post.og_image_url ? [post.og_image_url] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, blogId } = await params;

  setRequestLocale(locale);

  const post = await getCmsPostBySlug(blogId);

  if (!post) {
    notFound();
  }

  return (
    <>
      <section className="beauty-pagehero">
        <div className="beauty-pagehero__veil" />
        <div className="beauty-pagehero__inner">
          <div>
            <p className="beauty-pagehero__eyebrow">
              <Link href="/blog" style={{ color: 'inherit', textDecoration: 'none' }}>
                Journal
              </Link>
            </p>
            <h1 className="beauty-pagehero__heading">{post.title}</h1>
          </div>
          {post.excerpt ? (
            <p className="beauty-pagehero__lede">{post.excerpt}</p>
          ) : null}
        </div>
      </section>

      <section className="beauty-article">
        {post.body ? (
          <div className="beauty-article__prose" dangerouslySetInnerHTML={{ __html: post.body }} />
        ) : (
          <p className="beauty-article__empty">
            This post is published with metadata only — its content hasn&apos;t been added yet.
          </p>
        )}
      </section>
    </>
  );
}
