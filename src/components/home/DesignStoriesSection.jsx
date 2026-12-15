import { useCallback, useEffect, useRef, useState } from 'react';

const CENTER_SLIDES = [
  {
    src: '/assets/images/6943fa42609a794955d4a8a7_Design%20Stories%20Card%20Single%20Image3.jpg',
    alt: 'Design Stories Image',
  },
  {
    src: '/assets/images/6943fa423cf13a7463296f88_Design%20Stories%20Card%20Single%20Image2.jpg',
    alt: 'Design Stories',
  },
  {
    src: '/assets/images/69424e0787e9b49a83c46874_Design%20Stories%20Card%20Image2.jpg',
    alt: 'Design Stories Card Image',
  },
];

const SIDE_IMAGES_BY_SLIDE = [
  {
    leftDesktop: '/assets/images/6943fa425a46ea52c873357f_Design%20Stories%20Card%20Image%20left%20img1.png',
    leftMobile: '/assets/images/69517cadb4c295126dcf1ca1_Stories%20Image1.jpg',
    rightDesktop: '/assets/images/6943fa42da4116437028a2e0_Design%20Stories%20Card%20Image%20Right%20img3.png',
    rightMobile: '/assets/images/69517cade0f01b0b9c8af801_Stories%20Image2.jpg',
  },
  {
    leftDesktop: '/assets/images/6943fa423f0099507bcd0f48_Design%20Stories%20Card%20Image%20left%20img2.png',
    leftMobile: '/assets/images/69517cad3c9d2dc640ec6a45_Stories%20Image3.jpg',
    rightDesktop: '/assets/images/6943fa42bb6f25cb44457bcf_Design%20Stories%20Card%20Image%20Right%20img2.png',
    rightMobile: '/assets/images/69517cadb4c295126dcf1ca1_Stories%20Image1.jpg',
  },
  {
    leftDesktop: '/assets/images/69424e079779976628675bae_Design%20Stories%20Card%20Image1.png',
    leftMobile: '/assets/images/69517cade0f01b0b9c8af801_Stories%20Image2.jpg',
    rightDesktop: '/assets/images/69424e07dcfd42b29ee990f4_Design%20Stories%20Card%20Image3.png',
    rightMobile: '/assets/images/69517cad3c9d2dc640ec6a45_Stories%20Image3.jpg',
  },
];

export function DesignStoriesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentIndexRef = useRef(0);
  const slideRefs = useRef([]);
  const cleanupTimerRef = useRef(null);
  const touchStartXRef = useRef(0);
  const total = CENTER_SLIDES.length;

  const settleImmediate = useCallback((activeIdx) => {
    if (cleanupTimerRef.current) {
      clearTimeout(cleanupTimerRef.current);
      cleanupTimerRef.current = null;
    }
    slideRefs.current.forEach((slide, i) => {
      if (!slide) return;
      const active = i === activeIdx;
      slide.classList.toggle('is-active', active);
      slide.style.transition = '';
      slide.style.transform = '';
      slide.style.opacity = '';
      slide.style.visibility = '';
      slide.style.zIndex = '';
      slide.style.pointerEvents = '';
    });
  }, []);

  useEffect(() => {
    SIDE_IMAGES_BY_SLIDE.forEach((pair) => {
      [pair.leftDesktop, pair.leftMobile, pair.rightDesktop, pair.rightMobile].forEach((src) => {
        const pre = new Image();
        pre.src = src;
        if (typeof pre.decode === 'function') {
          pre.decode().catch(() => {});
        }
      });
    });

    settleImmediate(0);
    return () => {
      if (cleanupTimerRef.current) clearTimeout(cleanupTimerRef.current);
    };
  }, [settleImmediate]);

  const goTo = useCallback(
    (targetIdx, dir) => {
      const nextIndex = ((targetIdx % total) + total) % total;
      if (nextIndex === currentIndexRef.current) return;

      if (cleanupTimerRef.current) {
        settleImmediate(currentIndexRef.current);
      }

      const prevIndex = currentIndexRef.current;
      const outSlide = slideRefs.current[prevIndex];
      const inSlide = slideRefs.current[nextIndex];
      const direction = dir || (nextIndex > prevIndex ? 1 : -1);

      currentIndexRef.current = nextIndex;
      setCurrentIndex(nextIndex);

      if (!outSlide || !inSlide) return;

      outSlide.style.transition = 'none';
      outSlide.style.visibility = 'visible';
      outSlide.style.opacity = '1';
      outSlide.style.transform = 'translate3d(0, 0, 0) scale(1)';
      outSlide.style.zIndex = '2';
      outSlide.style.pointerEvents = 'none';

      inSlide.style.transition = 'none';
      inSlide.style.visibility = 'visible';
      inSlide.style.opacity = '0';
      inSlide.style.transform = `translate3d(${direction * 68}px, 0, 0) scale(1.035)`;
      inSlide.style.zIndex = '3';
      inSlide.style.pointerEvents = 'auto';
      inSlide.classList.add('is-active');

      void inSlide.offsetWidth;

      requestAnimationFrame(() => {
        const transitionRule =
          'transform 0.62s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.52s cubic-bezier(0.22, 1, 0.36, 1)';
        outSlide.style.transition = transitionRule;
        inSlide.style.transition = transitionRule;

        outSlide.style.transform = `translate3d(${-direction * 54}px, 0, 0) scale(0.965)`;
        outSlide.style.opacity = '0';

        inSlide.style.transform = 'translate3d(0, 0, 0) scale(1)';
        inSlide.style.opacity = '1';
      });

      cleanupTimerRef.current = setTimeout(() => {
        settleImmediate(currentIndexRef.current);
      }, 640);
    },
    [settleImmediate, total],
  );

  const handleNext = () => goTo(currentIndexRef.current + 1, 1);
  const handlePrev = () => goTo(currentIndexRef.current - 1, -1);

  const handleKeyAction = (event, action) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      action();
    }
  };

  const sidePair = SIDE_IMAGES_BY_SLIDE[currentIndex];

  return (
    <section id="design-stories" className="section design-stories">
      <div className="container">
        <div className="design-stories-section-title-wrapper">
          <div className="design-stories-section-title-single">
            <h2 className="section-title reveal-fade-up">THE HoME DESIGN YoU ALWAYS IMAGINE</h2>
          </div>
          <div className="design-stories-description-wrapper">
            <p className="section-description large-text reveal-fade-up">
              The room was accented with tasteful artwork adorning the walls, creating a harmonious blend of
              elegance and homeliness.
            </p>
          </div>
        </div>

        <div className="design-stories-content reveal-fade-up">
          <div className="design-stories-slider w-slider">
            <div className="design-stories-slider-mask w-slider-mask">
              <div className="design-stories-single">
                <div className="design-stories-flex">
                  <div className="design-stories-card-single design-stories-side-card">
                    <img
                      src={sidePair.leftDesktop}
                      loading="eager"
                      alt="Design Stories"
                      className="design-stories-card-image desktop"
                    />
                    <img
                      src={sidePair.leftMobile}
                      loading="eager"
                      alt="Stories Image"
                      className="design-stories-card-image mobile"
                    />
                  </div>

                  <div
                    className="design-stories-card-single active"
                    onTouchStart={(e) => {
                      touchStartXRef.current = e.changedTouches[0].screenX;
                    }}
                    onTouchEnd={(e) => {
                      const endX = e.changedTouches[0].screenX;
                      if (endX < touchStartXRef.current - 40) handleNext();
                      else if (endX > touchStartXRef.current + 40) handlePrev();
                    }}
                  >
                    <div className="design-stories-card-image-link-block w-inline-block">
                      {CENTER_SLIDES.map((slide, idx) => (
                        <div
                          key={slide.src}
                          ref={(el) => {
                            slideRefs.current[idx] = el;
                          }}
                          className={`design-stories-center-slide${idx === 0 ? ' is-active' : ''}`}
                          data-slide-index={idx}
                        >
                          <img
                            src={slide.src}
                            loading="eager"
                            alt={slide.alt}
                            className="design-stories-card-image"
                          />
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="design-stories-card-link-block w-inline-block"
                      aria-label="Next design story"
                      onClick={handleNext}
                    >
                      <img
                        src="/assets/images/69424f079103c6cf1792a6c9_Design%20Stories%20Card%20Link%20Block%20Arrow.svg"
                        loading="eager"
                        alt="Next"
                        className="design-stories-card-link-block-arrow"
                      />
                    </button>
                  </div>

                  <div className="design-stories-card-single design-stories-side-card">
                    <img
                      src={sidePair.rightDesktop}
                      loading="eager"
                      alt="Design Stories"
                      className="design-stories-card-image desktop"
                    />
                    <img
                      src={sidePair.rightMobile}
                      loading="eager"
                      alt="Stories Image"
                      className="design-stories-card-image mobile"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div
              className="design-stories-slider-arrow left w-slider-arrow-left"
              role="button"
              tabIndex={0}
              aria-label="Previous design story"
              onClick={handlePrev}
              onKeyDown={(e) => handleKeyAction(e, handlePrev)}
            >
              <img
                src="/assets/images/6942507fbe43325fe08c2643_Design%20Stories%20Slider%20Arrow%20Icon1.svg"
                loading="lazy"
                alt="Arrow "
                className="design-stories-slider-arrow-icon"
              />
            </div>

            <div
              className="design-stories-slider-arrow right w-slider-arrow-right"
              role="button"
              tabIndex={0}
              aria-label="Next design story"
              onClick={handleNext}
              onKeyDown={(e) => handleKeyAction(e, handleNext)}
            >
              <img
                src="/assets/images/6942507ffd6a20c1a6ec6b3f_Design%20Stories%20Slider%20Arrow%20Icon2.svg"
                loading="lazy"
                alt="Arrow "
                className="design-stories-slider-arrow-icon"
              />
            </div>

            <div className="design-stories-slider-nav w-slider-nav w-slider-nav-invert w-round">
              {CENTER_SLIDES.map((_, i) => {
                const isActive = i === currentIndex;
                return (
                  <div
                    key={i}
                    className={`w-slider-dot${isActive ? ' w-active' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`Show slide ${i + 1} of ${total}`}
                    aria-pressed={isActive ? 'true' : 'false'}
                    onClick={() => {
                      if (i !== currentIndexRef.current) {
                        goTo(i, i > currentIndexRef.current ? 1 : -1);
                      }
                    }}
                    onKeyDown={(e) => {
                      if ((e.key === 'Enter' || e.key === ' ') && i !== currentIndexRef.current) {
                        e.preventDefault();
                        goTo(i, i > currentIndexRef.current ? 1 : -1);
                      }
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
