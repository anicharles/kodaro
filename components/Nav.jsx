'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { nav, site } from '@/lib/site';

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className={open ? 'nav open' : 'nav'}>
      <Link href="/" className="logo" onClick={close}><i /><i />{site.name}</Link>
      <nav id="menu">
        {nav.map(([label, href]) => <Link key={href} href={href} onClick={close} aria-current={path === href ? 'page' : undefined}>{label}</Link>)}
        <Link href="/contact" className="btn" onClick={close}>Start a Project</Link>
      </nav>
      <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Toggle menu">{open ? '✕' : '☰'}</button>
    </header>
  );
}
