'use client';

import { useEffect, useState } from 'react';
import ArrowIcon from '@/components/arrow-icon';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      setVisible(window.scrollY >= window.innerHeight);
    }

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility);
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  if (!visible) return null;

  function scrollToTop() {
    document.querySelector('.site-header a')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  return <button type="button" className="scroll-to-top" onClick={scrollToTop} aria-label="Scroll to top" title="Scroll to top">
    <ArrowIcon />
  </button>;
}
