'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Replicates the v3.1 scroll fade-in: observes every .fade-in element and
// reveals it when it enters the viewport. Re-runs on every route change.
export default function ScrollFadeIn() {
  const pathname = usePathname();

  useEffect(() => {
    const els = document.querySelectorAll('.fade-in');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('visible');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
