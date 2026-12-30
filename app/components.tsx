'use client';

import Link from 'next/link';
import {useEffect, useState} from 'react';

export function Header() {
  const [open,setOpen] = useState(false);
  const [dark,setDark] = useState(false);
  useEffect(() => {
    const saved = window.localStorage.getItem('bridgeway-theme');
    const useDark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = useDark ? 'dark' : 'light';
    setDark(useDark);
  }, []);

  function toggleTheme() {
    const nextDark = !dark;
    document.documentElement.dataset.theme = nextDark ? 'dark' : 'light';
    window.localStorage.setItem('bridgeway-theme', nextDark ? 'dark' : 'light');
    setDark(nextDark);
  }

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="BridgeWay home"><img src="/logo.png" alt="BridgeWay" /></Link>
      <button className="mobile-nav-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(value => !value)}>{open ? '×' : '☰'}</button>
      <ThemeToggle dark={dark} onToggle={toggleTheme} />
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="/programs">Programs</Link>
        <Link href="/institutions">For Institutions</Link>
        <Link href="/impact">Our Impact</Link>
        <Link href="/discovery-lab">Discovery Lab</Link>
        <Link href="/about">About Us</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
        <Link href="/programs" onClick={()=>setOpen(false)}>Programs</Link>
        <Link href="/institutions" onClick={()=>setOpen(false)}>For Institutions</Link>
        <Link href="/impact" onClick={()=>setOpen(false)}>Our Impact</Link>
        <Link href="/discovery-lab" onClick={()=>setOpen(false)}>Discovery Lab</Link>
        <Link href="/about" onClick={()=>setOpen(false)}>About Us</Link>
        <Link href="/contact" onClick={()=>setOpen(false)}>Contact</Link>
        <Link className="button" href="/contact" onClick={()=>setOpen(false)}>Book a Demo</Link>
      </nav>}
      <Link className="button button-small header-cta" href="/contact">Book a Demo</Link>
    </header>
  );
}

function ThemeToggle({dark,onToggle}:{dark:boolean;onToggle:()=>void}) {
  return <button className="theme-toggle" type="button" onClick={onToggle} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} aria-pressed={dark}><span aria-hidden="true">{dark ? '☼' : '☾'}</span><span>{dark ? 'Light' : 'Dark'}</span></button>;
}

export function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="footer-brand"><img src="/logo.png" alt="BridgeWay"/><p>Bridging Classrooms to Real-World Possibilities.</p></div>
        <div><strong>Explore</strong><Link href="/programs">Programs</Link><Link href="/institutions">For Institutions</Link><Link href="/impact">Our Impact</Link><Link href="/discovery-lab">Discovery Lab</Link></div>
        <div><strong>Company</strong><Link href="/about">About Us</Link><Link href="/contact">Contact</Link><a href="https://www.linkedin.com/company/bridgewayy/" target="_blank" rel="noreferrer">LinkedIn</a></div>
        <div><strong>Contact</strong><a href="mailto:bridgewayy4@gmail.com">bridgewayy4@gmail.com</a><a href="tel:+917093634108">+91 70936 34108</a><span>Hyderabad, Telangana</span></div>
      </footer>
      <a className="whatsapp" href="https://wa.me/917093634108" target="_blank" rel="noreferrer" aria-label="Contact BridgeWay on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.9.32 1.78.59 2.63a2 2 0 01-.45 2.11L8 9.73a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.85.27 1.73.47 2.63.59A2 2 0 0122 16.92z"/></svg>
      </a>
    </>
  );
}
