import type { Metadata, Viewport } from 'next';
import './globals.css';
import './vengeance.css';
import './experience.css';
import './light-flow.css';
import {indexSite, siteOrigin} from '@/lib/site';
export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  twitter: { card:'summary_large_image' },
  icons: { icon:'/images/logo.webp' },
  robots: { index:indexSite,follow:indexSite }
};
export const viewport: Viewport = { themeColor: '#0a0a0a' };
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) {
  return <html lang="en"><head><link rel="preload" href="/fonts/bebas.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head><body><a className="skip-link" href="#main">Skip to content</a>{children}</body></html>;
}
