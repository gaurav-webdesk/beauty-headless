import { cache } from 'react';

import { GetLinksAndSectionsQuery } from '~/app/[locale]/(default)/page-data';
import { getSessionCustomerAccessToken } from '~/auth';
import { client } from '~/client';
import { readFragment } from '~/client/graphql';
import { revalidate } from '~/client/revalidate-target';
import { CurrencyCode } from '~/components/header/fragment';
import { getCmsNav } from '~/lib/cms';
import { getPreferredCurrencyCode } from '~/lib/currency';

import { BeautyFooter, BeautyFooterLink } from './beauty-footer';
import { FooterSectionsFragment } from './fragment';

const getFooterSections = cache(
  async (customerAccessToken?: string, currencyCode?: CurrencyCode) => {
    const { data: response } = await client.fetch({
      document: GetLinksAndSectionsQuery,
      customerAccessToken,
      variables: { currencyCode },
      // Needed on every page; don't validate the token (cached errors could cause redirect loops).
      validateCustomerAccessToken: false,
      fetchOptions: customerAccessToken ? { cache: 'no-store' } : { next: { revalidate } },
    });

    return readFragment(FooterSectionsFragment, response).site;
  },
);

// The Vellum storefront uses a custom dark footer that matches the live
// reference (https://beauty.workspacecms.ai/) pixel-for-pixel. The columns are
// dynamic: Shop = BigCommerce categories, Brand + Help = 1Digital CMS pages.
export const Footer = async () => {
  const customerAccessToken = await getSessionCustomerAccessToken();
  const currencyCode = await getPreferredCurrencyCode();

  const [sectionsData, cmsNav] = await Promise.all([
    getFooterSections(customerAccessToken, currencyCode),
    getCmsNav(),
  ]);

  // Shop column — BigCommerce categories.
  const shopLinks: BeautyFooterLink[] = sectionsData.categoryTree
    .slice(0, 6)
    .map((category) => ({ label: category.name, href: category.path }));

  // Brand + Help columns — CMS pages, split evenly across the two columns.
  const cmsPages: BeautyFooterLink[] = cmsNav.all;
  const mid = Math.ceil(cmsPages.length / 2);
  const brandLinks = cmsPages.slice(0, mid);
  const helpLinks = cmsPages.slice(mid);

  return <BeautyFooter brandLinks={brandLinks} helpLinks={helpLinks} shopLinks={shopLinks} />;
};
