import Link from 'next/link';
import { nav, site } from '@/lib/site';

export default function Footer() {
  return (
    <footer>
      <div><Link href="/" className="logo"><i /><i />{site.name}</Link><p>{site.tagline} in {site.city}, building for clients everywhere.</p></div>
      <nav>{[...nav, ['Contact', '/contact']].map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}</nav>
      <div><a href={`mailto:${site.email}`}>{site.email}</a><p>© {new Date().getFullYear()} {site.name}</p></div>
    </footer>
  );
}
