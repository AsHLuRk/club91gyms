import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Page not found | Club 91 Gyms', robots: { index: false } };

export default function NotFound() {
  return <main id="main" className="container section">
    <h1 style={{fontSize: 'clamp(52px, 7vw, 96px)'}}>Page not found.</h1>
    <p><a className="text-link" href="/">Club 91 homepage</a></p>
    <p><a className="text-link" href="/locations/">Find a gym location</a></p>
  </main>;
}
