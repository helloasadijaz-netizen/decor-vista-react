import { useEffect, useRef, useState } from 'react';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogPosts';
import { useDocumentBody } from '../hooks/useDocumentBody';

export function BlogPage() {
  useDocumentBody({
    title: 'Blog \u2014 Decor Vista | Interior Design & Home Styling',
    description:
      'Decor Vista provides modern luxury interior design and bespoke home styling solutions with timeless aesthetics and impeccable craftsmanship.',
    bodyClassName: 'dv-blog-page',
  });

  const [activeCategory, setActiveCategory] = useState('all');
  const [filterGeneration, setFilterGeneration] = useState(0);
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;

    const reveals = Array.from(root.querySelectorAll('.dv-blog-reveal'));
    if (!reveals.length) return undefined;

    const markVisible = (el) => {
      el.dataset.dvBlogRevealed = '1';
      if (!el.classList.contains('is-visible')) {
        el.classList.add('is-visible');
      }
    };

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      reveals.forEach(markVisible);
      return undefined;
    }

    const timers = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          markVisible(entry.target);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px',
      },
    );

    const classGuard =
      'MutationObserver' in window
        ? new MutationObserver((mutations) => {
            mutations.forEach((m) => {
              const t = m.target;
              if (t instanceof Element && t.dataset.dvBlogRevealed === '1' && !t.classList.contains('is-visible')) {
                t.classList.add('is-visible');
              }
            });
          })
        : null;

    if (classGuard) {
      reveals.forEach((el) => classGuard.observe(el, { attributes: true, attributeFilter: ['class'] }));
    }

    const isInViewport = (el) => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const rect = el.getBoundingClientRect();
      return rect.bottom >= 0 && rect.top <= vh * 0.96;
    };

    let raf1 = null;
    let raf2 = null;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        const initialInView = [];
        reveals.forEach((el) => {
          if (isInViewport(el)) {
            initialInView.push(el);
          } else {
            observer.observe(el);
          }
        });

        initialInView.forEach((el, idx) => {
          timers.push(
            setTimeout(() => {
              markVisible(el);
            }, Math.min(idx * 90, 360)),
          );
        });
      });
    });

    let scrollRaf = 0;
    const onScrollCheck = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        reveals.forEach((el) => {
          if (el.dataset.dvBlogRevealed === '1') return;
          if (isInViewport(el)) {
            markVisible(el);
            observer.unobserve(el);
          }
        });
      });
    };

    window.addEventListener('scroll', onScrollCheck, { passive: true });
    window.addEventListener('resize', onScrollCheck, { passive: true });

    return () => {
      observer.disconnect();
      if (classGuard) classGuard.disconnect();
      window.removeEventListener('scroll', onScrollCheck);
      window.removeEventListener('resize', onScrollCheck);
      if (raf1) cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      timers.forEach((t) => clearTimeout(t));
    };
  }, []);

  useEffect(() => {
    if (filterGeneration === 0) return;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let shownIndex = 0;

    cardRefs.current.forEach((card) => {
      if (!card) return;
      const cardCategory = (card.getAttribute('data-category') || '').toLowerCase();
      const shouldShow = activeCategory === 'all' || cardCategory === activeCategory;

      card.classList.remove('is-entering');
      card.style.animationDelay = '';

      if (shouldShow) {
        card.classList.add('is-visible');
        if (!reducedMotion) {
          void card.offsetWidth;
          card.style.animationDelay = `${Math.min(shownIndex * 45, 270)}ms`;
          card.classList.add('is-entering');
        }
        shownIndex += 1;
      }
    });
  }, [activeCategory, filterGeneration]);

  const handleFilterClick = (categoryKey) => {
    setActiveCategory(categoryKey);
    setFilterGeneration((g) => g + 1);
  };

  const visibleCount =
    activeCategory === 'all'
      ? BLOG_POSTS.length
      : BLOG_POSTS.filter((p) => p.category === activeCategory).length;

  const statusText =
    filterGeneration === 0
      ? `Showing all ${BLOG_POSTS.length} articles.`
      : `${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} category selected: showing ${visibleCount} articles.`;

  const preventPendingNavigation = (event) => {
    event.preventDefault();
  };

  return (
    <div ref={sectionRef}>
      <section className="section inner-banner">
        <div className="w-layout-blockcontainer container w-container">
          <div className="inner-banner-title-description">
            <h1 className="inner-banner-title dv-blog-reveal">Blog &amp; Insight</h1>
            <p className="inner-banner-description blog dv-blog-reveal">
              We offer a full spectrum of interior design services, thoughtfully tailored to bring your
              vision to life with clarity, creativity, and care.
            </p>
          </div>
        </div>
      </section>

      <section id="blog-collection" className="section main-blog">
        <div className="w-layout-blockcontainer container w-container">
          <div className="main-blog-tabs-menu" role="tablist" aria-label="Blog category filters">
            {BLOG_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  className={`main-blog-tabs-menu-link${isSelected ? ' is-active w--current' : ''}`}
                  data-blog-filter={cat.key}
                  role="tab"
                  aria-selected={isSelected ? 'true' : 'false'}
                  aria-pressed={isSelected ? 'true' : 'false'}
                  onClick={() => handleFilterClick(cat.key)}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <p
            id="dv-blog-filter-status"
            className="w-sr-only"
            aria-live="polite"
            style={{
              position: 'absolute',
              width: '1px',
              height: '1px',
              padding: 0,
              margin: '-1px',
              overflow: 'hidden',
              clip: 'rect(0, 0, 0, 0)',
              whiteSpace: 'nowrap',
              border: 0,
            }}
          >
            {statusText}
          </p>

          <div className="dv-blog-grid">
            {BLOG_POSTS.map((post, idx) => {
              const isMatch = activeCategory === 'all' || post.category === activeCategory;
              return (
                <article
                  key={post.slug}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`dv-blog-card blog-post-single dv-blog-reveal${isMatch ? '' : ' is-hidden'}`}
                  data-category={post.category}
                  hidden={!isMatch}
                >
                  <a
                    aria-label={post.title}
                    href="#article-pending"
                    data-article-slug={post.slug}
                    className="dv-blog-image-wrapper blog-post-image-wrapper w-inline-block"
                    onClick={preventPendingNavigation}
                  >
                    <img
                      src={post.image}
                      loading="lazy"
                      alt={post.title}
                      className="dv-blog-image blog-post-image"
                    />
                  </a>
                  <div className="dv-blog-title-description blog-post-title-description">
                    <a
                      href="#article-pending"
                      data-article-slug={post.slug}
                      className="dv-blog-title blog-post-title"
                      onClick={preventPendingNavigation}
                    >
                      {post.title}
                    </a>
                    <p className="dv-blog-description blog-post-description">{post.description}</p>
                  </div>
                  <img
                    src="/assets/images/694c4f1a24a240785d359a3c_Blog%20Line.png"
                    loading="lazy"
                    alt=""
                    className="dv-blog-line blog-post-line"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
