import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';

import { cmsPageKind, getCmsPageBySlug, listCmsPages } from '~/lib/cms';
import { getMetadataAlternates } from '~/lib/seo/canonical';

import './cms-page.css';

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  try {
    const pages = await listCmsPages();

    return pages.filter((page) => page.slug !== 'cart').map((page) => ({ slug: page.slug }));
  } catch {
    // If the CMS is unreachable at build time, fall back to on-demand rendering.
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = await getCmsPageBySlug(slug);

  if (!page) {
    return {};
  }

  return {
    title: page.seo_title ?? page.title,
    description: page.seo_description ?? undefined,
    robots: page.robots ?? undefined,
    alternates: page.canonical_url
      ? { canonical: page.canonical_url }
      : await getMetadataAlternates({ path: `/pages/${slug}`, locale }),
    openGraph: {
      title: page.seo_title ?? page.title,
      description: page.og_description ?? page.seo_description ?? undefined,
      images: page.og_image_url ? [page.og_image_url] : undefined,
    },
  };
}

export default async function CmsPage({ params }: Props) {
  const { locale, slug } = await params;

  setRequestLocale(locale);

  const page = await getCmsPageBySlug(slug);

  if (!page) {
    notFound();
  }

  return (
    <>
      <section className="beauty-pagehero">
        <div className="beauty-pagehero__veil" />
        <div className="beauty-pagehero__inner">
          <div>
            <p className="beauty-pagehero__eyebrow">{cmsPageKind(page.slug)}</p>
            <h1 className="beauty-pagehero__heading">{page.title}</h1>
          </div>
          {page.seo_description ? (
            <p className="beauty-pagehero__lede">{page.seo_description}</p>
          ) : null}
        </div>
      </section>

      <section className="beauty-article">
        {page.body ? (
          // First-party CMS content authored by the site owner in 1Digital.
          <div className="beauty-article__prose" dangerouslySetInnerHTML={{ __html: page.body }} />
        ) : (
          <p className="beauty-article__empty">
            This page is published in the CMS with SEO metadata only — its content blocks haven’t
            been added yet.
          </p>
        )}
      </section>
    </>
  );
}
