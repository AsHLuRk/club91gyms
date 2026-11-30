import type { MetadataRoute } from 'next';
import { indexSite, siteOrigin } from '@/lib/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: indexSite ? { userAgent: '*', allow: '/' } : { userAgent: '*', disallow: '/' },
    sitemap: `${siteOrigin}/sitemap.xml`,
  };
}
