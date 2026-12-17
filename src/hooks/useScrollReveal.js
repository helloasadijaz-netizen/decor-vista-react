import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Mirrors original Zenvira / Decor Vista scroll reveal choreography across React routes:
 * - Preserves .reveal-text, .reveal-fade-up, .reveal-card, .reveal-slide-left, .reveal-slide-right transforms
 * - Guards revealed elements with data-dv-revealed="1" + MutationObserver so React className updates
 *   (e.g., opening an FAQ accordion or filtering tabs) never wipe .is-visible
 * - Only reveals unvisited elements once they actually enter the viewport, so scrolling down OR
 *   scrolling up after an anchor jump animates sections smoothly
 * - Properly cleans up observers, timers, RAFs, and listeners on unmount / route change
 */
export function useScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const selector =
      '.reveal-text, .reveal-fade-up, .reveal-card, .reveal-slide-left, .reveal-slide-right';
    const revealTargets = Array.from(document.querySelectorAll(selector));
    if (!revealTargets.length) return undefined;

    const markRevealed = (el) => {
      el.dataset.dvRevealed = '1';
      if (!el.classList.contains('is-visible')) {
        el.classList.add('is-visible');
      }
    };

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      revealTargets.forEach(markRevealed);
      return undefined;
    }

    const timers = [];

    const revealElement = (el, delayMs) => {
      if (el.dataset.dvRevealed === '1' && el.classList.contains('is-visible')) return;
      if (delayMs > 0) {
        el.style.setProperty('--dv-reveal-delay', `${delayMs}ms`);
      }
      markRevealed(el);
      const cleanupId = window.setTimeout(() => {
        el.style.removeProperty('--dv-reveal-delay');
      }, delayMs + 950);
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

    // Guard against React className reconciliation stripping 'is-visible' on interactive elements
    let classGuard = null;
    if ('MutationObserver' in window) {
      classGuard = new MutationObserver((mutations) => {
        mutations.forEach((m) => {
          const target = m.target;
          if (
            target instanceof Element &&
            target.dataset.dvRevealed === '1' &&
            !target.classList.contains('is-visible')
          ) {
            target.classList.add('is-visible');
          }
        });
      });

      revealTargets.forEach((el) => {
        classGuard.observe(el, { attributes: true, attributeFilter: ['class'] });
      });
    }

    const revealBatch = (elements) => {
      elements.forEach((el, idx) => {
        revealElement(el, getStaggerDelay(el, idx));
      });
    };

    const isInViewport = (el, margin = 0.96) => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const r = el.getBoundingClientRect();
      return r.bottom >= 0 && r.top <= vh * margin;
    };

    let raf1 = 0;
    let raf2 = 0;
    let observer = null;
    let scrollRaf = 0;
    let onViewportChange = null;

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

      // Wait double-RAF so initial mount scrollTo / hash positioning has settled cleanly
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          const initialBatch = [];
          revealTargets.forEach((el) => {
            if (el.dataset.dvRevealed === '1') {
              markRevealed(el);
            } else if (isInViewport(el, 0.95)) {
              initialBatch.push(el);
            } else {
              observer.observe(el);
            }
          });

          if (initialBatch.length) {
            revealBatch(initialBatch);
          }
        });
      });

      // Fallback check on both scroll down & scroll up + resize for fast programmatic jumps
      const checkVisibleTargets = () => {
        scrollRaf = 0;
        const batch = [];
        revealTargets.forEach((el) => {
          if (el.dataset.dvRevealed === '1') return;
          if (isInViewport(el, 0.96)) {
            batch.push(el);
            observer.unobserve(el);
          }
        });
        if (batch.length) revealBatch(batch);
      };

      onViewportChange = () => {
        if (!scrollRaf) {
          scrollRaf = window.requestAnimationFrame(checkVisibleTargets);
        }
      };

      window.addEventListener('scroll', onViewportChange, { passive: true });
      window.addEventListener('resize', onViewportChange, { passive: true });

      // Secondary check after hash-scroll delay (useDocumentBody waits ~60ms on hash links)
      timers.push(window.setTimeout(checkVisibleTargets, 140));
    } else {
      revealTargets.forEach(markRevealed);
    }

    return () => {
      if (raf1) window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      timers.forEach((id) => window.clearTimeout(id));
      if (observer) observer.disconnect();
      if (classGuard) classGuard.disconnect();
      if (onViewportChange) {
        window.removeEventListener('scroll', onViewportChange);
        window.removeEventListener('resize', onViewportChange);
      }
    };
  }, [pathname]);
}
