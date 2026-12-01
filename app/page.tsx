import Home from './home';
import StructuredData from '@/components/structured-data';
import { searchMetadata } from '@/lib/search-metadata';
import { gagan } from '@/lib/branches';
import { siteOrigin } from '@/lib/site';

export const metadata = searchMetadata(
  'Club 91 Gyms by Gagan Fitness | Gyms in Punjab',
  'Explore our gyms at Gian Sager Medical College, SVIET Campus and Baltana, Zirakpur. Train with Gagan online or in person, or get updates on the Rajpura opening.',
  '/',
);

export default function Page() {
  const organization = {
    '@type': 'Organization', '@id': siteOrigin + '/#organization',
    name: 'Club 91 Gyms by Gagan Fitness', url: siteOrigin + '/',
    logo: siteOrigin + '/images/logo.webp', telephone: '+' + gagan.phone,
    sameAs: ['https://www.instagram.com/gagan_fitnesss/'],
  };
  return <>
    <Home />
    <StructuredData data={{ '@context': 'https://schema.org', '@graph': [
      organization,
      { '@type': 'WebSite', name: 'Club 91 Gyms', url: siteOrigin + '/', publisher: { '@id': organization['@id'] } },
    ] }} />
  </>;
}
