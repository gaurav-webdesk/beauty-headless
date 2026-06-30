/**
 * 1Digital Workspace CMS — headless content client.
 *
 * Server-only. Reads its Bearer token from the ONEDIGITAL_API_TOKEN env var
 * (never expose it to the browser). Endpoints are the live v1 shape:
 *   GET {base}/api/v1/{site}/pages   -> { data: CmsPage[],  meta }
 *   GET {base}/api/v1/{site}/posts   -> { data: CmsPost[],  meta }
 * Both list endpoints embed full content; there is no working detail-by-id
 * endpoint, so we resolve single records by filtering the list.
 */
import 'server-only';

import { cache } from 'react';

const BASE = process.env.ONEDIGITAL_API_BASE ?? 'https://app.1digital.ai';
const SITE = process.env.ONEDIGITAL_SITE_SLUG ?? 'sites-demo-beauty';

// Re-fetch CMS content at most every 5 minutes.
const REVALIDATE_SECONDS = 300;

export interface CmsPage {
  id: string;
  slug: string;
  title: string;
  body: string | null;
  layout: unknown;
  seo_title: string | null;
  seo_description: string | null;
  og_description: string | null;
  og_image_url: string | null;
  canonical_url: string | null;
  robots: string | null;
  status: string;
  published_at: string | null;
  created_at: string | null;
  updated_at: string | null;
}

interface CmsListResponse<T> {
  data: T[];
  meta: { total: number; page: number; per_page: number };
}

function authHeaders(): HeadersInit {
  const token = process.env.ONEDIGITAL_API_TOKEN;

  if (!token) {
    throw new Error('Missing ONEDIGITAL_API_TOKEN');
  }

  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/json',
  };
}

async function cmsFetch<T>(resource: string): Promise<T> {
  const res = await fetch(`${BASE}/api/v1/${SITE}/${resource}`, {
    headers: authHeaders(),
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!res.ok) {
    throw new Error(`CMS request failed (${resource}): ${res.status}`);
  }

  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const data: T = await res.json();

  return data;
}

export interface CmsPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  body: string | null;
  featured_image_url: string | null;
  seo_title: string | null;
  seo_description: string | null;
  og_description: string | null;
  og_image_url: string | null;
  canonical_url: string | null;
  robots: string | null;
  status: string;
  published_at: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export const listCmsPosts = cache(async (): Promise<CmsPost[]> => {
  const json = await cmsFetch<CmsListResponse<CmsPost>>('posts');

  return json.data.filter((post) => post.status === 'published');
});

export const getCmsPostBySlug = cache(async (slug: string): Promise<CmsPost | null> => {
  const posts = await listCmsPosts();

  return posts.find((post) => post.slug === slug) ?? null;
});

export const listCmsPages = cache(async (): Promise<CmsPage[]> => {
  const json = await cmsFetch<CmsListResponse<CmsPage>>('pages');

  return json.data.filter((page) => page.status === 'published');
});

export const getCmsPageBySlug = cache(async (slug: string): Promise<CmsPage | null> => {
  const pages = await listCmsPages();

  return pages.find((page) => page.slug === slug) ?? null;
});

// A short, human-readable label derived from the slug prefix.
export function cmsPageKind(slug: string): string {
  if (slug.startsWith('collections-')) {
    return 'Collection';
  }

  if (slug.startsWith('product-')) {
    return 'Product';
  }

  return 'Page';
}

// The on-site URL for a CMS page. `cart` reuses the existing BigCommerce cart
// route; everything else is served by the generic /pages/[slug] renderer.
export function cmsPageHref(slug: string): string {
  if (slug === 'cart') {
    return '/cart';
  }

  return `/pages/${slug}`;
}

export interface CmsNavLink {
  label: string;
  href: string;
}

export interface CmsNav {
  collections: CmsNavLink[];
  products: CmsNavLink[];
  other: CmsNavLink[];
  all: CmsNavLink[];
}

const EMPTY_NAV: CmsNav = { collections: [], products: [], other: [], all: [] };

/**
 * CMS pages grouped for header/footer navigation. This runs on every page via
 * the shared Header/Footer, so it must never throw — on any failure (missing
 * token, network error) it returns empty groups and the site renders normally.
 */
export const getCmsNav = cache(async (): Promise<CmsNav> => {
  try {
    // The cart already has a first-class BigCommerce route in the nav icons.
    const pages = (await listCmsPages()).filter((page) => page.slug !== 'cart');

    const toLink = (page: CmsPage): CmsNavLink => ({
      label: page.title,
      href: cmsPageHref(page.slug),
    });

    const isCollection = (page: CmsPage) => page.slug.startsWith('collections-');
    const isProduct = (page: CmsPage) => page.slug.startsWith('product-');

    return {
      collections: pages.filter(isCollection).map(toLink),
      products: pages.filter(isProduct).map(toLink),
      other: pages.filter((page) => !isCollection(page) && !isProduct(page)).map(toLink),
      all: pages.map(toLink),
    };
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.warn('getCmsNav failed; rendering without CMS links:', error);
    }

    return EMPTY_NAV;
  }
});
