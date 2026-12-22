import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { SlidePillButton } from '../common/SlidePillButton';

const FEATURED_TOP_ROW = [
  {
    wrapperClass: 'featured-projects-card one',
    singleClass: 'featured-projects-card-single reveal-slide-left',
    imageWrapClass: 'featured-projects-image-wrapper w-inline-block',
    buttonWrapClass: 'featured-projects-card-button-wrapper one',
    to: '/projects/the-glass-atrium',
    image: '/assets/images/69414b1359fc9bd1c5426ba2_Featured%20Projects%20Image4.webp',
    smImage: '/assets/images/69414b1359fc9bd1c5426ba2_Featured%20Projects%20Image4-sm.webp',
    ariaLabel: 'image',
    label: 'The Glass Atrium',
  },
  {
    wrapperClass: 'featured-projects-card two',
    singleClass: 'featured-projects-card-single two reveal-slide-right',
    imageWrapClass: 'featured-projects-image-wrapper two w-inline-block',
    buttonWrapClass: 'featured-projects-card-button-wrapper two',
    to: '/projects/oak-ivory',
    image: '/assets/images/69414b376b31e12290523000_Featured%20Projects%20Image3.webp',
    ariaLabel: 'image',
    label: 'Oak & Ivory',
  },
];

const FEATURED_BOTTOM_ROW = [
  {
    wrapperClass: 'featured-projects-card three',
    singleClass: 'featured-projects-card-single reveal-slide-left',
    imageWrapClass: 'featured-projects-image-wrapper three w-inline-block',
    buttonWrapClass: 'featured-projects-card-button-wrapper three',
    to: '/projects/the-terra-house',
    image: '/assets/images/69414b535c04dce74adc071a_Featured%20Projects%20Image2.webp',
    ariaLabel: 'image',
    label: 'The Terra House',
  },
  {
    wrapperClass: 'featured-projects-card four',
    singleClass: 'featured-projects-card-single four reveal-slide-right',
    imageWrapClass: 'featured-projects-image-wrapper four w-inline-block',
    buttonWrapClass: 'featured-projects-card-button-wrapper four',
    to: '/projects/the-framework-lab',
    image: '/assets/images/69414b781fd9a548bc20f750_Featured%20Projects%20Image1.webp',
    smImage: '/assets/images/69414b781fd9a548bc20f750_Featured%20Projects%20Image1-sm.webp',
    ariaLabel: 'imgae',
    label: 'The Framework Lab',
  },
];

const IDENTITY_TRANSFORM = {
  transform: 'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
};

// Target indices matching rolling digit strips for: 300+, 720+, 60+, 4.8%
const COUNTER_TARGET_INDICES = [7, 3, 7, 6, 3, 7, 7, 3, 7, 3];

export function FeaturedProjectsSection() {
  const counterWrapperRef = useRef(null);

  useEffect(() => {
    const counterWrapper = counterWrapperRef.current;
    if (!counterWrapper) return undefined;

    const columns = Array.from(counterWrapper.querySelectorAll('.single-counter-wrap'));
    if (!columns.length) return undefined;

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timers = [];
    let hasRun = false;
    let observer = null;

    columns.forEach((col) => {
      col.style.transform = 'translateY(0px)';
    });

    const positionColumns = (animated) => {
      columns.forEach((col, i) => {
        const targetIdx = COUNTER_TARGET_INDICES[i] !== undefined ? COUNTER_TARGET_INDICES[i] : 0;
        const firstDigit = col.querySelector('.number-digit');
        const apply = () => {
          const digitHeight = firstDigit ? firstDigit.offsetHeight || 82 : 82;
          const offset = targetIdx * digitHeight;
          if (!animated || reducedMotion) {
            col.style.transition = 'none';
          } else {
            col.style.transition = '';
          }
          col.style.transform = `translateY(-${offset}px)`;
        };

        if (animated && !reducedMotion) {
          timers.push(window.setTimeout(apply, 120 + i * 110));
        } else {
          apply();
        }
      });
    };

    const runCounterAnimation = () => {
      if (hasRun) return;
      hasRun = true;
      positionColumns(true);
    };

    const isVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const r = counterWrapper.getBoundingClientRect();
      return r.bottom >= 0 && r.top <= vh * 0.95;
    };

    if (isVisible()) {
      runCounterAnimation();
    } else if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            runCounterAnimation();
            observer.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      observer.observe(counterWrapper);
    } else {
      timers.push(window.setTimeout(runCounterAnimation, 400));
    }

    const onScroll = () => {
      if (!hasRun && isVisible()) {
        runCounterAnimation();
        if (observer) observer.disconnect();
      }
    };

    const onResize = () => {
      if (hasRun) positionColumns(false);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      if (observer) observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section id="projects" className="section featured-projects">
      <div className="featured-projects-container">
        <div className="featured-projects-wrapper">
          <div className="container featured-projects">
            <div className="featured-projects-section-title-wrapper">
              <div className="featured-projects-section-title">
                <h2 className="section-title color-change reveal-fade-up">Our Featured Projects</h2>
              </div>
              <div className="featured-projects-description-wrapper">
                <p className="section-description large-text color-change reveal-fade-up">
                  A glimpse into the spaces we&rsquo;ve transformed &mdash; where creativity, craftsmanship,
                  and comfort come together in perfect harmony.
                </p>
              </div>
            </div>

            <div className="featured-projects-card-wrapper">
              <div className="featured-projects-top-content">
                {[FEATURED_TOP_ROW, FEATURED_BOTTOM_ROW].map((row, rowIndex) => (
                  <div key={rowIndex} className="featured-projects-card-content">
                    {row.map((card) => (
                      <div key={card.label} className={card.wrapperClass}>
                        <div className="featured-projects-card-collection-list-wrapper w-dyn-list">
                          <div role="list" className="featured-projects-card-collection-list w-dyn-items">
                            <div role="listitem" className="featured-projects-card-collection-item w-dyn-item">
                              <div className={card.singleClass}>
                                <Link aria-label={card.ariaLabel} to={card.to} className={card.imageWrapClass}>
                                  <img
                                    src={card.image}
                                    srcSet={card.smImage ? `${card.smImage} 420w, ${card.image} 557w` : undefined}
                                    sizes={card.smImage ? '(max-width: 767px) 92vw, 45vw' : undefined}
                                    loading="lazy"
                                    decoding="async"
                                    style={IDENTITY_TRANSFORM}
                                    alt=""
                                    className="featured-projects-image"
                                  />
                                </Link>
                                <div className={card.buttonWrapClass}>
                                  <div className="featured-projects-card-button">
                                    <div className="featured-projects-card-button-circle" />
                                    <div className="featured-projects-card-button-text">{card.label}</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}

                <div className="featured-projects-button-wrapper">
                  <SlidePillButton label="See All Projects" to="/project" variant="white" />
                </div>
              </div>

              <div className="featured-projects-bottom-content">
                <div ref={counterWrapperRef} className="our-mission-counter-wrapper mb0">
                  <div className="our-mission-counter-single">
                    <div className="summery-counter-wrap">
                      <div className="single-counter-wrap one">
                        {[0, 1, 2, 3, 4, 5, 6, 3, 8, 9].map((d, i) => (
                          <h2 key={i} className="number-digit white">{d}</h2>
                        ))}
                      </div>
                      <div className="single-counter-wrap two">
                        {[0, 1, 2, 0, 4, 5, 6, 7, 8, 9].map((d, i) => (
                          <h2 key={i} className="number-digit white">{d}</h2>
                        ))}
                      </div>
                      <div className="single-counter-wrap one">
                        {[0, 1, 2, 3, 4, 5, 6, 0, 8, 9].map((d, i) => (
                          <h2 key={i} className="number-digit white">{d}</h2>
                        ))}
                      </div>
                      <h2 className="number-digit white">+</h2>
                    </div>
                    <div className="our-mission-counter-text color-change">Satisfied Client&apos;s</div>
                  </div>
                  <div className="our-mission-counter-line color-change" />

                  <div className="our-mission-counter-single">
                    <div className="summery-counter-wrap">
                      <div className="single-counter-wrap one">
                        {[0, 1, 2, 3, 4, 5, 7, 6, 8, 9].map((d, i) => (
                          <h2 key={i} className="number-digit white">{d}</h2>
                        ))}
                      </div>
                      <div className="single-counter-wrap two">
                        {[0, 1, 2, 2, 4, 5, 6, 7, 8, 9].map((d, i) => (
                          <h2 key={i} className="number-digit white">{d}</h2>
                        ))}
                      </div>
                      <div className="single-counter-wrap one">
                        {[0, 1, 2, 3, 4, 5, 6, 0, 8, 9].map((d, i) => (
                          <h2 key={i} className="number-digit white">{d}</h2>
                        ))}
                      </div>
                      <h2 className="number-digit white">+</h2>
                    </div>
                    <div className="our-mission-counter-text color-change">Project Completed</div>
                  </div>
                  <div className="our-mission-counter-line color-change" />

                  <div className="our-mission-counter-single">
                    <div className="summery-counter-wrap">
                      <div className="single-counter-wrap one">
                        {[0, 1, 2, 3, 4, 5, 6, 6, 8, 9].map((d, i) => (
                          <h2 key={i} className="number-digit white">{d}</h2>
                        ))}
                      </div>
                      <div className="single-counter-wrap two">
                        {[0, 1, 2, 0, 4, 5, 6, 7, 8, 9].map((d, i) => (
                          <h2 key={i} className="number-digit white">{d}</h2>
                        ))}
                      </div>
                      <h2 className="number-digit white">+</h2>
                    </div>
                    <div className="our-mission-counter-text color-change">Expert Designers</div>
                  </div>
                  <div className="our-mission-counter-line color-change" />

                  <div className="our-mission-counter-single">
                    <div className="summery-counter-wrap">
                      <div className="single-counter-wrap one">
                        {[0, 1, 2, 3, 4, 5, 6, 4, 8, 9].map((d, i) => (
                          <h2 key={i} className="number-digit white">{d}</h2>
                        ))}
                      </div>
                      <h2 className="number-digit white">.</h2>
                      <div className="single-counter-wrap two">
                        {[0, 1, 2, 8, 4, 5, 6, 7, 8, 9].map((d, i) => (
                          <h2 key={i} className="number-digit white">{d}</h2>
                        ))}
                      </div>
                      <h2 className="number-digit white">%</h2>
                    </div>
                    <div className="our-mission-counter-text color-change">Reviews Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
