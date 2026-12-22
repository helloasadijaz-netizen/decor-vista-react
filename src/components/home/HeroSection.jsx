import { useEffect, useRef, useState } from 'react';

export function HeroSection() {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const [email, setEmail] = useState('');
  const [validationMsg, setValidationMsg] = useState('');
  const [validationColor, setValidationColor] = useState('');

  useEffect(() => {
    const hero = heroRef.current;
    const bg = bgRef.current;
    if (!hero || !bg) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const introDuration = 850;
    const maxZoomDelta = 0.1;
    let playIntro = !prefersReducedMotion;
    const introStart = performance.now();
    let introScaleOffset = playIntro ? 0.14 : 0;
    let currentScrollDelta = 0;
    let targetScrollDelta = 0;
    let rafId = null;

    const getTargetScrollDelta = () => {
      const heroH = Math.max(hero.offsetHeight || 794, 400);
      const sy = window.scrollY || window.pageYOffset || 0;
      const progress = Math.min(Math.max(sy / heroH, 0), 1);
      const eased = 0.5 - 0.5 * Math.cos(Math.PI * progress);
      return maxZoomDelta * eased;
    };

    const applyScale = (scale) => {
      bg.style.setProperty('--hero-bg-scale', String(Number(scale.toFixed(5))));
    };

    const tick = (now) => {
      let introRunning = false;
      if (playIntro && introScaleOffset > 0) {
        const elapsed = now - introStart;
        const p = Math.min(Math.max(elapsed / introDuration, 0), 1);
        const outQuad = 1 - (1 - p) * (1 - p);
        introScaleOffset = 0.14 * (1 - outQuad);
        if (p < 1) introRunning = true;
        else introScaleOffset = 0;
      }

      const diff = targetScrollDelta - currentScrollDelta;
      if (Math.abs(diff) >= 0.00025) {
        currentScrollDelta += diff * 0.24;
      } else {
        currentScrollDelta = targetScrollDelta;
      }

      applyScale(1 + introScaleOffset + currentScrollDelta);

      if (introRunning || Math.abs(targetScrollDelta - currentScrollDelta) >= 0.00025) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const onScroll = () => {
      targetScrollDelta = getTargetScrollDelta();
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    targetScrollDelta = getTargetScrollDelta();
    currentScrollDelta = targetScrollDelta;
    applyScale(1 + introScaleOffset + currentScrollDelta);
    if (playIntro) {
      rafId = requestAnimationFrame(tick);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const val = email.trim();
    if (!val) {
      setValidationMsg('Please enter your email address.');
      setValidationColor('#ffd6d6');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      setValidationMsg('Please enter a valid email address.');
      setValidationColor('#ffd6d6');
      return;
    }
    setValidationMsg('Thank you! Your inquiry has been received.');
    setValidationColor('#d2ffe0');
    setEmail('');
  };

  return (
    <section ref={heroRef} id="hero" className="section banner dv-hero-section">
      <div className="banner-content">
        <div className="banner-wrapper">
          <div className="container banner-container">
            <div className="banner-typography">
              <div className="banner-title-description">
                <div className="banner-title-wrapper">
                  <div className="overflow-hidden">
                    <h1 className="banner-title reveal-fade-up reveal-text">
                      INTERIOR
                      <br />
                      DESIGN AGENCY
                    </h1>
                  </div>
                </div>
                <p className="banner-description-text">
                  Tasteful artwork lined the walls, infusing the room with a quiet elegance and a warm,
                  lived-in charm.
                </p>
              </div>
              <div className="banner-form-wrapper">
                <div className="banner-form-rating-wrapper reveal-fade-up">
                  <div className="banner-form-rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <img
                        key={star}
                        src="/assets/images/69302514e914e0fad05b075c_Banner%20Form%20Rating%20Icon.svg"
                        loading="eager"
                        alt="Star"
                        className="banner-form-rating-icon"
                      />
                    ))}
                  </div>
                  <div className="banner-form-rating-text">Ratings Points 4.8</div>
                </div>
                <div className="banner-form-block">
                  <form
                    id="hero-email-form"
                    name="hero-email-form"
                    method="get"
                    className="banner-form"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <div className="banner-form-single">
                      <input
                        className="banner-form-input-field"
                        maxLength={256}
                        name="hero-email"
                        placeholder="Type your email address"
                        type="email"
                        id="hero-email-input"
                        aria-label="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                      <button type="submit" className="hero-submit-button">
                        Get Started
                      </button>
                    </div>
                    <div
                      className="banner-form-validation"
                      id="hero-email-validation"
                      aria-live="polite"
                      style={validationColor ? { color: validationColor } : undefined}
                    >
                      {validationMsg}
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="banner-bg-wrapper">
          <img
            ref={bgRef}
            src="/assets/images/693019d8e901f72eea8f9300_Banner%20Image.webp"
            srcSet="/assets/images/693019d8e901f72eea8f9300_Banner%20Image-sm.webp 768w, /assets/images/693019d8e901f72eea8f9300_Banner%20Image.webp 1440w"
            sizes="100vw"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            alt=""
            aria-hidden="true"
            className="banner-bg"
          />
          <div className="banner-bg-shape" />
          <div className="banner-dark-overlay" />
        </div>
      </div>
    </section>
  );
}
