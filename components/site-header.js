'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import ThemeToggle from '@/components/theme-toggle';

const links = [
  ['/', 'home'],
  ['/experience', 'experiences'],
  ['/blog', 'writing'],
  ['/photography', 'photos'],
];

export default function SiteHeader() {
  const headerRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const header = headerRef.current;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      root.style.setProperty('--site-header-height', `${header.getBoundingClientRect().height}px`);
    });

    function updateScrolled() {
      setScrolled(window.scrollY > 0);
    }

    observer.observe(header);
    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });
    return () => {
      observer.disconnect();
      root.style.removeProperty('--site-header-height');
      window.removeEventListener('scroll', updateScrolled);
    };
  }, []);

  return <header ref={headerRef} className="site-header" data-scrolled={scrolled}>
    <nav aria-label="Main navigation">
      {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
      <ThemeToggle />
    </nav>
  </header>;
}
