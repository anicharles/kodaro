import '@fontsource-variable/urbanist';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';

export const metadata = {
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: 'We design, build and launch fast websites, web apps and online stores.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><div className="shell"><Nav /><main>{children}</main><Footer /></div></body>
    </html>
  );
}
