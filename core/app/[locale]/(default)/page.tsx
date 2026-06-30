import { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import { getMetadataAlternates } from '~/lib/seo/canonical';

import { BeautyHome } from './_components/beauty-home';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return {
    alternates: await getMetadataAlternates({ path: '/', locale }),
  };
}

export default async function Home({ params }: Props) {
  const { locale } = await params;

  setRequestLocale(locale);

  return <BeautyHome />;
}
