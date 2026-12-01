import type { Metadata } from 'next';
import { siteOrigin } from './site';

export function searchMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'Club 91 Gyms',
      title,
      description,
      url: new URL(path, siteOrigin),
      images: [{ url: '/images/cardio-wide.webp', width: 1600, height: 1200, alt: 'The cardio floor at Club 91 Gyms' }],
    },
  };
}
