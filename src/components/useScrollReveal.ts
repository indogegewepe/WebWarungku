import { useEffect } from 'react';

export function useScrollReveal(pathname: string) {
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionPreference.matches || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('scroll-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0, rootMargin: '0px 0px -24px 0px' }
    );

    document.querySelectorAll('#main [data-scroll-reveal]').forEach((element) => {
      if (!element.classList.contains('scroll-revealed')) {
        observer.observe(element);
      }
    });

    const handleMotionChange = () => {
      if (motionPreference.matches) {
        observer.disconnect();
      }
    };
    motionPreference.addEventListener('change', handleMotionChange);
    return () => {
      observer.disconnect();
      motionPreference.removeEventListener('change', handleMotionChange);
    };
  }, [pathname]);
}
