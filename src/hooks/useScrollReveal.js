import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Mirrors original initScrollReveal() across React route transitions:
 * - Elements above viewport reveal immediately without transition flash
 * - Elements inside initial viewport reveal smoothly on double-RAF + sibling stagger
 * - Elements below fold wait cleanly until scrolled into view via IntersectionObserver + scroll fallback
 */
export function useScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const selector =
      '.reveal-text, .reveal-fade-up, .reveal-card, .reveal-slide-left, .reveal-slide-right';
    const revealTargets = Array.from(document.querySelectorAll(selector));
    if (!revealTargets.length) return undefined;

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const timers = [];

    const revealElement = (el, delayMs) => {
      if (el.classList.contains('is-visible')) return;
      if (delayMs > 0) {
        el.style.setProperty('--dv-reveal-delay', `${delayMs}ms`);
      }
      el.classList.add('is-visible');
      const cleanupId = window.setTimeout(() => {
        el.style.removeProperty('--dv-reveal-delay');
      }, delayMs + 900);
      timers.push(cleanupId);
    };

    const getStaggerDelay = (el, fallbackIndex) => {
      const explicit = parseInt(el.getAttribute('data-reveal-delay') || '', 10);
      if (!Number.isNaN(explicit)) return explicit;

      if (
        el.classList.contains('reveal-card') ||
        el.classList.contains('reveal-slide-left') ||
        el.classList.contains('reveal-slide-right')
      ) {
        const group =
          el.closest(
            '.core-values-card-wrapper, .pricing-collection-list, .faq-wrapper, .cta-main, .blog-collection-list, .featured-projects-content, .dv-service-grid, .dv-about-values-grid'
          ) || el.parentElement;
        if (group) {
          const siblings = Array.from(
            group.querySelectorAll('.reveal-card, .reveal-slide-left, .reveal-slide-right')
          );
          const idx = siblings.indexOf(el);
          if (idx >= 0) return Math.min(idx * 160, 480);
        }
      }
      return Math.min(fallbackIndex * 110, 330);
    };

    const vh = window.innerHeight || document.documentElement.clientHeight;
    const initialInView = [];

    revealTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0) {
        el.style.setProperty('--dv-reveal-delay', '0ms');
        el.classList.add('is-visible');
      } else if (rect.top <= vh * 0.94 && rect.bottom >= 0) {
        initialInView.push(el);
      }
    });

    let raf1 = 0;
    let raf2 = 0;
    if (initialInView.length) {
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          initialInView.forEach((el, idx) => {
            revealElement(el, getStaggerDelay(el, idx));
          });
        });
      });
    }

    const revealBatch = (elements) => {
      elements.forEach((el, idx) => {
        revealElement(el, getStaggerDelay(el, idx));
      });
    };

    let observer = null;
    let onScrollCheck = null;

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries, obs) => {
          const ready = [];
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              ready.push(entry.target);
              obs.unobserve(entry.target);
            }
          });
          if (ready.length) revealBatch(ready);
        },
        {
          root: null,
          rootMargin: '0px 0px -16px 0px',
          threshold: 0.04,
        }
      );

      revealTargets.forEach((el) => {
        if (!el.classList.contains('is-visible') && !initialInView.includes(el)) {
          observer.observe(el);
        }
      });

      onScrollCheck = () => {
        const curVh = window.innerHeight || document.documentElement.clientHeight;
        const batch = [];
        revealTargets.forEach((el) => {
          if (el.classList.contains('is-visible') || initialInView.includes(el)) return;
          const r = el.getBoundingClientRect();
          if (r.top <= curVh * 0.96) {
            batch.push(el);
            observer.unobserve(el);
          }
        });
        if (batch.length) revealBatch(batch);
      };
      window.addEventListener('scroll', onScrollCheck, { passive: true });
    } else {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
    }

    return () => {
      if (raf1) window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      timers.forEach((id) => window.clearTimeout(id));
      if (observer) observer.disconnect();
      if (onScrollCheck) window.removeEventListener('scroll', onScrollCheck);
    };
  }, [pathname]);
}
