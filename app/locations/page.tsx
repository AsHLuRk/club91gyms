import { ArrowLeft, ArrowUpRight, MapPin } from 'lucide-react';
import StructuredData from '@/components/structured-data';
import { branches, directionsUrl } from '@/lib/branches';
import { searchMetadata } from '@/lib/search-metadata';
import { siteOrigin } from '@/lib/site';
import './locations.css';

export const metadata = searchMetadata(
  'Gym locations, directions and contacts | Club 91 Gyms',
  'Find addresses, maps and branch contacts for Club 91 at Gian Sager Medical College, SVIET Campus and Baltana, Zirakpur, plus opening enquiries for Kanika Garden, Rajpura.',
  '/locations/',
);

export default function LocationsPage() {
  const gyms = branches.filter(branch => !branch.upcoming).map(branch => ({
    '@type': 'ExerciseGym',
    '@id': `${siteOrigin}/locations/#${branch.id}`,
    name: `Club 91 Gyms — ${branch.name}`,
    url: `${siteOrigin}/locations/#${branch.id}`,
    parentOrganization: { '@id': siteOrigin + '/#organization' },
    address: {
      '@type': 'PostalAddress', streetAddress: branch.streetAddress,
      addressLocality: branch.locality, addressRegion: 'Punjab', addressCountry: 'IN',
    },
    telephone: '+' + branch.contact.phone,
    hasMap: branch.mapUrl,
  }));

  return <main id="main" className="container club-directory">
    <a className="text-link" href="/#branches"><ArrowLeft size={16}/> Back to Club 91 gyms</a>
    <h1>Gym locations<span>.</span></h1>
    <div className="directory-list">
      {branches.map(branch => <section id={branch.id} key={branch.id} aria-labelledby={branch.id + '-name'}>
        <p className="eyebrow">{branch.upcoming ? 'Opening soon' : 'Operating branch'}</p>
        <h2 id={branch.id + '-name'}>{branch.name}</h2>
        <address><MapPin size={18} aria-hidden="true"/>{branch.address}</address>
        <p>{branch.upcoming ? 'Contact Gagan for opening updates.' : 'Call the branch to confirm hours or arrange a visit.'}</p>
        <div className="directory-actions">
          <a className="text-link" href={directionsUrl(branch)} target="_blank" rel="noreferrer">
            {branch.mapUrl ? 'View map' : 'Find the campus on Maps'} <ArrowUpRight size={16}/>
          </a>
          <a className="text-link" href={'tel:+' + branch.contact.phone}>{branch.contact.name} · {branch.contact.displayPhone}</a>
        </div>
      </section>)}
    </div>
    <StructuredData data={{ '@context': 'https://schema.org', '@graph': gyms }}/>
  </main>;
}
