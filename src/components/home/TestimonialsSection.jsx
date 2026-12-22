import { useCallback, useEffect, useRef, useState } from 'react';

const TESTIMONIAL_SLIDES = [
  {
    quote:
      '\u201cI\u2019VE BEEN WORKING WITH DECOR VISTA FOR THE PAST YEAR, AND THEY TRULY TRANSFORMED THE LOOK OF OUR HOME.\u201d',
    authorImage: '/assets/images/69341b28882df952b8e3247c_Testimonial%20Author%20Image1.webp',
    authorName: 'Theodore Reilly',
    authorBio: 'Future Quality Agent',
  },
  {
    quote:
      '\u201cTHE TEAM\u2019S COMMITMENT TO OUR VISION WAS IMPRESSIVE, AND THE FINAL LIVING SPACE REFLECTS THAT ELEGANCE.\u201d',
    authorImage: '/assets/images/69341b2872af76ad83ad0f23_Testimonial%20Author%20Image2.webp',
    authorName: 'Alex Carter',
    authorBio: 'Urban Planning Specialist',
  },
  {
    quote:
      '\u201cI WAS HESITANT ABOUT INTERIOR STYLING, BUT DECOR VISTA EXCEEDED EVERY EXPECTATION WE EVER HAD.\u201d',
    authorImage: '/assets/images/69341b28348fa2070d111587_Testimonial%20Author%20Image3.webp',
    authorName: 'Eleanor Ernser',
    authorBio: 'Creative Administrator',
  },
  {
    quote:
      '\u201cTHANKS TO THEIR EXPERTISE, WHAT SEEMED LIKE AN IMPOSSIBLE TRANSFORMATION BECAME A SEAMLESS JOURNEY.\u201d',
    authorImage: '/assets/images/69341b285c4ea8320a0df552_Testimonial%20Author%20Image4.webp',
    authorName: 'Theodore Reilly',
    authorBio: 'Future Quality Agent',
  },
];

export function TestimonialsSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeDot, setActiveDot] = useState(0);
  const currentIndexRef = useRef(0);
  const swapTimerRef = useRef(null);
  const touchStartXRef = useRef(0);
  const total = TESTIMONIAL_SLIDES.length;

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
    };
  }, []);

  const goToSlide = useCallback(
    (idx) => {
      const nextIndex = ((idx % total) + total) % total;
      if (nextIndex === currentIndexRef.current) return;

      if (swapTimerRef.current) {
        clearTimeout(swapTimerRef.current);
        swapTimerRef.current = null;
      }

      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const halfDuration = reducedMotion ? 0 : 350;

      setActiveDot(nextIndex);
      currentIndexRef.current = nextIndex;

      if (halfDuration === 0) {
        setActiveSlide(nextIndex);
        return;
      }

      setActiveSlide(null);
      swapTimerRef.current = setTimeout(() => {
        setActiveSlide(nextIndex);
        swapTimerRef.current = null;
      }, halfDuration);
    },
    [total],
  );

  return (
    <section id="testimonials" className="section testimonial">
      <div className="container">
        <div className="testimonial-content">
          <div className="testimonial-title-wrapper">
            <h2 className="testimonial-title reveal-fade-up">WHat our customer says</h2>
          </div>

          <div
            className="testimonial-wrapper reveal-fade-up"
            onTouchStart={(e) => {
              touchStartXRef.current = e.changedTouches[0].screenX;
            }}
            onTouchEnd={(e) => {
              const endX = e.changedTouches[0].screenX;
              if (endX < touchStartXRef.current - 45) goToSlide(currentIndexRef.current + 1);
              else if (endX > touchStartXRef.current + 45) goToSlide(currentIndexRef.current - 1);
            }}
          >
            <div className="testimonial-bg-card layer-3" aria-hidden="true" />
            <div className="testimonial-bg-card layer-2" aria-hidden="true" />
            <div className="testimonial-bg-card layer-1" aria-hidden="true" />

            <div className="testimonial-slider-card">
              <div className="testimonial-slides-viewport">
                {TESTIMONIAL_SLIDES.map((slide, idx) => (
                  <div
                    key={`${slide.authorName}-${idx}`}
                    className={`testimonial-slide${activeSlide === idx ? ' active' : ''}`}
                    data-slide-index={idx}
                  >
                    <div className="testimonial-slider-description-wrapper">
                      <p className="testimonial-slider-description">{slide.quote}</p>
                    </div>
                    <div className="testimonial-slider-card-author-wrapper">
                      <div className="testimonial-slider-card-author-single">
                        <img
                          src={slide.authorImage}
                          loading="lazy"
                          decoding="async"
                          alt={slide.authorName}
                          className="testimonial-author-image"
                        />
                        <div className="testimonial-slider-card-author-name-bio">
                          <div className="testimonial-slider-card-author-name">{slide.authorName}</div>
                          <div className="testimonial-slider-card-author-bio">{slide.authorBio}</div>
                        </div>
                      </div>
                      <div className="testimonial-slider-card-rating-wrapper">
                        <div className="testimonial-slider-card-rating-star-wrapper">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <img
                              key={star}
                              src="/assets/images/69341c8b70000ba65eeb75af_Testimonial%20Slider%20Card%20Rating%20Star.svg"
                              loading="lazy"
                              alt="Rating Star"
                              className="testimonial-slider-card-rating-star"
                            />
                          ))}
                        </div>
                        <div className="testimonial-slider-card-rating-text">Ratings Points 4.8</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="testimonial-pagination" role="tablist" aria-label="Testimonial slides navigation">
              {TESTIMONIAL_SLIDES.map((_, idx) => {
                const isSelected = activeDot === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`testimonial-dot${isSelected ? ' active' : ''}`}
                    data-slide={idx}
                    aria-label={`Go to slide ${idx + 1}`}
                    aria-selected={isSelected ? 'true' : 'false'}
                    role="tab"
                    onClick={() => goToSlide(idx)}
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
