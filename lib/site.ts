export const siteOrigin = 'https://club91gyms.in';

// Metadata is rendered at build time because both hosts serve the static export.
export const indexSite =
  process.env.WORKERS_CI_BRANCH === 'main' ||
  process.env.VERCEL_ENV === 'production';
