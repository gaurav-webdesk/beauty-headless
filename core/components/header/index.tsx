import { cache } from 'react';

import { GetLinksAndSectionsQuery } from '~/app/[locale]/(default)/page-data';
import { getSessionCustomerAccessToken } from '~/auth';
import { client } from '~/client';
import { graphql, readFragment } from '~/client/graphql';
import { revalidate } from '~/client/revalidate-target';
import { TAGS } from '~/client/tags';
import { Image } from '~/components/image';
import { StoreLogoFragment } from '~/components/store-logo/fragment';
import { logoTransformer } from '~/data-transformers/logo-transformer';
import { getCartId } from '~/lib/cart';
import { getCmsNav } from '~/lib/cms';
import { getPreferredCurrencyCode } from '~/lib/currency';

import { BeautyHeader } from './beauty-header';
import { CurrencyCode, HeaderLinksFragment } from './fragment';

const GetCartCountQuery = graphql(`
  query GetCartCountQuery($cartId: String) {
    site {
      cart(entityId: $cartId) {
        entityId
        lineItems {
          totalQuantity
        }
      }
    }
  }
`);

const getCartCount = cache(async (cartId: string, customerAccessToken?: string) => {
  const response = await client.fetch({
    document: GetCartCountQuery,
    variables: { cartId },
    customerAccessToken,
    fetchOptions: {
      cache: 'no-store',
      next: {
        tags: [TAGS.cart],
      },
    },
  });

  return response.data.site.cart?.lineItems.totalQuantity ?? null;
});

const getHeaderLinks = cache(async (customerAccessToken?: string, currencyCode?: CurrencyCode) => {
  const { data: response } = await client.fetch({
    document: GetLinksAndSectionsQuery,
    customerAccessToken,
    variables: { currencyCode },
    // Since this query is needed on every page, it's a good idea not to validate the customer access token.
    // The 'cache' function also caches errors, so we might get caught in a redirect loop if the cache saves an invalid token error response.
    validateCustomerAccessToken: false,
    fetchOptions: customerAccessToken ? { cache: 'no-store' } : { next: { revalidate } },
  });

  const { categoryTree } = readFragment(HeaderLinksFragment, response).site;
  const { settings } = response.site;
  const logo = settings ? logoTransformer(readFragment(StoreLogoFragment, settings)) : null;

  return { categoryTree, logo };
});

export const Header = async () => {
  const [customerAccessToken, currencyCode, cartId] = await Promise.all([
    getSessionCustomerAccessToken(),
    getPreferredCurrencyCode(),
    getCartId(),
  ]);

  const { categoryTree, logo } = await getHeaderLinks(customerAccessToken, currencyCode);

  const categoryLinks = categoryTree.slice(0, 5).map(({ name, path, children }) => ({
    label: name,
    href: path,
    groups: children.map((firstChild) => ({
      label: firstChild.name,
      href: firstChild.path,
      links: firstChild.children.map((secondChild) => ({
        label: secondChild.name,
        href: secondChild.path,
      })),
    })),
  }));

  const cmsNav = await getCmsNav();
  const storeName = 'Vellum Beauty Co.';

  // Left nav: BC categories only (up to 4)
  const leftLinks = categoryLinks.slice(0, 4);

  // Right nav: prefer CMS "other" pages; backfill from collections/products; always include Blog.
  // Drop the first CMS page (Hydration & Recovery) per design.
  const cmsRightPages = [
    ...cmsNav.other,
    ...cmsNav.collections,
    ...cmsNav.products,
  ].slice(1, 3).map((link) => ({ label: link.label, href: link.href }));

  const rightLinks = [...cmsRightPages, { label: 'Blog', href: '/blog' }].slice(0, 4);

  const cartCount = cartId ? await getCartCount(cartId, customerAccessToken) : null;

  // Use the logo configured on the BigCommerce store (settings.logoV2). When it's
  // an image logo we render it directly; a text logo falls back to styled text.
  const logoNode =
    logo == null || typeof logo === 'string' ? (
      <span className="bh__logo-text">{logo ?? storeName}</span>
    ) : (
      <Image
        className="bh__logo-img"
        src={logo.src}
        alt={logo.alt || storeName}
        width={160}
        height={36}
        priority
      />
    );

  return (
    <BeautyHeader
      logo={logoNode}
      leftLinks={leftLinks}
      rightLinks={rightLinks}
      cartCount={cartCount}
      cartHref="/cart"
      wishlistHref="/account/wishlists"
      searchHref="/search"
      searchPlaceholder="Search Vellum..."
    />
  );
};
