import { useEffect, useRef, useState } from 'react';
import { CtaSection } from '../components/common/CtaSection';
import { FaqSection } from '../components/common/FaqSection';
import { SlidePillButton } from '../components/common/SlidePillButton';
import { SERVICE_FAQ_ITEMS } from '../data/faqData';
import { useDocumentBody } from '../hooks/useDocumentBody';
import { useScrollReveal } from '../hooks/useScrollReveal';

const TICKER_IMAGES = [
  {
    src: '/assets/images/service/Service-Banner-Ticker-1.webp',
    alt: 'Sculpted plaster lounge designed by Decor Vista',
  },
  {
    src: '/assets/images/service/Service-Banner-Ticker-2.webp',
    alt: 'Curved color-blocked reading nook interior',
  },
  {
    src: '/assets/images/service/Service-Banner-Ticker-3.webp',
    alt: 'Warm timber sunroom with sculptural chair',
  },
  {
    src: '/assets/images/service/Service-Banner-Ticker-4.webp',
    alt: 'Sunlit courtyard foliage and natural stone wall',
  },
  {
    src: '/assets/images/service/Service-Banner-Ticker-5.webp',
    alt: 'Bespoke bedroom palette and soft drapery',
  },
];

const TRUST_METRICS = [
  { graphClass: 'trust-graph one', title: 'Satisfied Clients', target: 300, decimals: 0, suffix: '+' },
  { graphClass: 'trust-graph two', title: 'Satisfied Clients', target: 620, decimals: 0, suffix: '+' },
  { graphClass: 'trust-graph three', title: 'Satisfied Clients', target: 60, decimals: 0, suffix: '+' },
  { graphClass: 'trust-graph four', title: 'Reviews Rating', target: 4.8, decimals: 1, suffix: '%' },
];

const SERVICE_ITEMS = [
  {
    title: 'Residential Interiors',
    titleClass: 'services-card-name color-change one',
    description:
      'Tailored private homes and apartments designed around natural daylight, tactile finishes, and serene everyday flow.',
    featuresClass: 'services-features-wrapper',
    features: ['Apartment', 'Villa', 'Modern Homes', 'Renovation', 'Custom Furniture', 'Minimal Design'],
    image: '/assets/images/6942850b46da3c29bafaaeac_Services%20Image4.webp',
    alt: 'Residential Interiors living space',
  },
  {
    title: 'Commercial Spaces',
    titleClass: 'services-card-name color-change one',
    description:
      'Studios, retail environments, and hospitality venues crafted to express brand identity while elevating flow and acoustic comfort.',
    featuresClass: 'services-features-wrapper two',
    features: ['Offices', 'Caf\u00e9s', 'Restaurants', 'Retail Stores', 'Co-working', 'Studios'],
    image: '/assets/images/69428508d75e26a12bee9458_Services%20Image3.webp',
    alt: 'Commercial Spaces interior',
  },
  {
    title: 'Renovation & Remodeling',
    titleClass: 'services-card-name color-change',
    description:
      'Reimagining existing layouts with thoughtful spatial reconfiguration, updated material palettes, and dependable build supervision.',
    featuresClass: 'services-features-wrapper',
    features: ['Remodeling', 'Extensions', 'Upgrades', 'Material Selection', 'Space Planning', 'Lighting Design'],
    image: '/assets/images/69428504f5e1b2e4328d5e32_Services%20Image2.webp',
    alt: 'Renovation & Remodeling planning table',
  },
  {
    title: 'Furniture & Styling',
    titleClass: 'services-card-name color-change',
    description:
      'Curated furnishings, bespoke millwork, lighting fixtures, and artful finishing layers that unite a room with lasting warmth.',
    featuresClass: 'services-features-wrapper four',
    features: ['Furniture Design', 'Lighting', 'Color Palette', 'Decor', 'Art', 'Styling'],
    image: '/assets/images/694284e9882e925d4566145b_Services%20Image1.webp',
    alt: 'Furniture & Styling composition',
  },
];

const WORK_STEPS = [
  {
    number: '01',
    title: 'DISCOVERY',
    description:
      'We begin by understanding your architecture, daily routines, functional requirements, and aesthetic aspirations to anchor the brief.',
  },
  {
    number: '02',
    title: 'CONCEPT DESIGN',
    description:
      'Our studio translates initial direction into spatial layouts, tactile mood boards, and tonal material studies crafted for natural light.',
  },
  {
    number: '03',
    title: 'DESIGN DEVELOPMENT',
    description:
      'Detailed elevation drawings, custom joinery specifications, lighting plans, and procurement schedules align every element ahead of build.',
  },
  {
    number: '04',
    title: 'EXECUTION',
    description:
      'From contractor coordination to final furniture placement and art styling, we oversee completion with clarity and craft.',
  },
];

function formatMetricValue(metric, progress) {
  const val = metric.target * progress;
  const numText = metric.decimals > 0 ? val.toFixed(metric.decimals) : Math.round(val).toString();
  return `${numText}${metric.suffix}`;
}

export function ServicePage() {
  useDocumentBody({
    title: 'Services \u2014 Decor Vista | Interior Design & Home Styling',
    description:
      'Decor Vista provides modern luxury interior design and bespoke home styling solutions with timeless aesthetics and impeccable craftsmanship.',
    bodyClassName: 'dv-service-page',
  });
  useScrollReveal();

  const [trustRevealed, setTrustRevealed] = useState(false);
  const [metricTexts, setMetricTexts] = useState(() =>
    TRUST_METRICS.map((m) => `${m.decimals > 0 ? m.target.toFixed(m.decimals) : m.target}${m.suffix}`),
  );
  const [revealedImages, setRevealedImages] = useState({
    expertise1: false,
    expertise2: false,
    work: false,
  });

  const trustRef = useRef(null);
  const expertise1Ref = useRef(null);
  const expertise2Ref = useRef(null);
  const workImgRef = useRef(null);

  useEffect(() => {
    const content = trustRef.current;
    if (!content) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let started = false;
    let rafId = null;
    let timerId = null;
    let observer = null;

    const run = () => {
      if (started) return;
      started = true;
      setTrustRevealed(true);

      if (reduced) {
        setMetricTexts(TRUST_METRICS.map((m) => formatMetricValue(m, 1)));
        return;
      }

      const duration = 1200;
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        setMetricTexts(TRUST_METRICS.map((m) => formatMetricValue(m, eased)));
        if (elapsed < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setMetricTexts(TRUST_METRICS.map((m) => formatMetricValue(m, 1)));
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const checkVisible = () => {
      const rect = content.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      return rect.top < vh * 0.94 && rect.bottom > 0;
    };

    if (checkVisible()) {
      timerId = setTimeout(run, 160);
    } else if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              run();
              observer.disconnect();
            }
          });
        },
        { threshold: 0.12 },
      );
      observer.observe(content);
    } else {
      run();
    }

    const onScrollCheck = () => {
      if (!started && checkVisible()) {
        run();
        if (observer) observer.disconnect();
      }
    };

    window.addEventListener('scroll', onScrollCheck, { passive: true });

    return () => {
      if (timerId) clearTimeout(timerId);
      if (rafId) cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
      window.removeEventListener('scroll', onScrollCheck);
    };
  }, []);

  useEffect(() => {
    const entries = [
      { key: 'expertise1', el: expertise1Ref.current },
      { key: 'expertise2', el: expertise2Ref.current },
      { key: 'work', el: workImgRef.current },
    ].filter((item) => item.el);

    if (!entries.length) return undefined;

    const markVisible = (key) => {
      setRevealedImages((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
    };

    const revealVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      entries.forEach(({ key, el }) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) {
          markVisible(key);
        }
      });
    };

    let obs = null;
    if ('IntersectionObserver' in window) {
      obs = new IntersectionObserver(
        (ioEntries) => {
          ioEntries.forEach((entry) => {
            if (entry.isIntersecting) {
              const found = entries.find((item) => item.el === entry.target);
              if (found) markVisible(found.key);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 },
      );
      entries.forEach(({ el }) => obs.observe(el));
    }

    window.addEventListener('scroll', revealVisible, { passive: true });
    revealVisible();

    return () => {
      window.removeEventListener('scroll', revealVisible);
      if (obs) obs.disconnect();
    };
  }, []);

  return (
    <>
      <section className="section service-banner">
        <div className="service-banner-content">
          <div className="service-banner-top-content">
            <div className="container">
              <div className="service-banner-title-description">
                <div className="overflow-hidden">
                  <h1 className="service-banner-title reveal-text is-visible">
                    INTERIOR DESIGN SHAPED BY
                    <br />
                    STORY, FUNCTION, AND BEAUTY
                  </h1>
                </div>
                <div className="overflow-hidden">
                  <p className="service-banner-description reveal-fade-up is-visible">
                    We craft refined interiors that unite daily comfort, natural light, and timeless
                    architectural character.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="service-banner-bottom-content">
            <div className="service-banner-ticker" aria-label="Featured interior design highlights">
              <div className="service-banner-ticker-content">
                {[0, 1].map((trackIdx) => (
                  <div key={trackIdx} className="service-banner-inner-ticker">
                    {TICKER_IMAGES.map((img, i) => (
                      <div key={`${trackIdx}-${i}`} className="service-banner-ticker-image-wrapper">
                        <img
                          src={img.src}
                          loading={trackIdx === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                          aria-hidden={trackIdx === 1 ? 'true' : undefined}
                          alt={img.alt}
                          className="service-banner-ticker-image"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section trust-section">
        <div className="container inner-container">
          <div className="trust-section-title-wrapper">
            <h2 className="trust-section-title reveal-fade-up">
              FROM CONCEPT TO COMPLETION, WE DELIVER REFINED INTERIORS WITH ATTENTION{' '}
              <span className="trust-section-title-span">TO DETAIL AND ENDURING CRAFTSMANSHIP.</span>
            </h2>
          </div>

          <div
            ref={trustRef}
            className={`trust-content${trustRevealed ? ' is-revealed' : ''}`}
            aria-label="Service overview metrics (editable template placeholders)"
          >
            <div className="w-layout-grid trust-grid">
              {TRUST_METRICS.map((metric, idx) => (
                <div key={idx} className="trust-single" data-placeholder-stat="true">
                  <div className={metric.graphClass}>
                    <div className="trust-graph-line" />
                    <div className="trust-graph-title-wrapper">
                      <div className="trust-graph-title">{metric.title}</div>
                    </div>
                  </div>
                  <div className="trust-number">{metricTexts[idx]}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="our-expertise" className="section our-expertise">
        <div className="container inner-container">
          <div className="our-expertise-content">
            <div className="w-layout-grid our-expertise-grid">
              <div className="our-expertise-single">
                <div
                  ref={expertise1Ref}
                  className={`our-expertise-image-wrapper mb24${revealedImages.expertise1 ? ' is-revealed' : ''}`}
                >
                  <img
                    src="/assets/images/service/Our-Expertise-1.webp"
                    srcSet="/assets/images/service/Our-Expertise-1-sm.webp 420w, /assets/images/service/Our-Expertise-1.webp 644w"
                    sizes="(max-width: 767px) 92vw, 48vw"
                    loading="lazy"
                    decoding="async"
                    alt="Curved accent armchair beside tall sheer curtains"
                    className="our-expertise-image"
                  />
                  <div className="our-expertise-image-shape" />
                </div>
                <div className="our-expertise-description-wrapper">
                  <p className="our-expertise-description reveal-fade-up">
                    We bring structure to the creative journey—combining clear spatial planning with honest
                    natural finishes to build interiors that endure. From initial sketches through final
                    placement, every decision honors purpose, proportion, and daily calm.
                  </p>
                </div>
              </div>

              <div className="our-expertise-single right-side">
                <div className="our-expertise-typography">
                  <div className="our-expertise-title-description">
                    <div className="overflow-hidden">
                      <h2 className="our-expertise-title reveal-fade-up">
                        Where Thoughtful Interiors Meet Personal Vision and Purposeful Living
                      </h2>
                    </div>
                    <div className="overflow-hidden">
                      <p className="our-expertise-description-text reveal-fade-up">
                        Every project unfolds as an open collaboration rooted in trust, technical rigor, and a
                        commitment to spaces tailored around how you genuinely live and work.
                      </p>
                    </div>
                  </div>
                  <div className="overflow-hidden">
                    <div className="primary-button-wrapper reveal-fade-up">
                      <SlidePillButton label="About Us" to="/about-us" />
                    </div>
                  </div>
                </div>

                <div
                  ref={expertise2Ref}
                  className={`our-expertise-image-wrapper${revealedImages.expertise2 ? ' is-revealed' : ''}`}
                >
                  <img
                    src="/assets/images/service/Our-Expertise-2.webp"
                    srcSet="/assets/images/service/Our-Expertise-2-sm.webp 420w, /assets/images/service/Our-Expertise-2.webp 644w"
                    sizes="(max-width: 767px) 92vw, 48vw"
                    loading="lazy"
                    decoding="async"
                    alt="Sunlit lounge chair and textured wool rug"
                    className="our-expertise-image"
                  />
                  <div className="our-expertise-image-shape" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="our-services" className="section our-services">
        <div className="container inner-container">
          <div className="our-services-title-wrapper">
            <div className="our-services-title-single-wrapper">
              <h2 className="section-title reveal-fade-up">OUR SERVICES</h2>
            </div>
            <div className="our-services-description-wrapper">
              <p className="section-description services-main reveal-fade-up">
                From spatial strategy to bespoke styling, our multi-disciplinary scope supports private
                residences, hospitality venues, renovations, and curated interiors.
              </p>
            </div>
          </div>

          <div className="services-content">
            {SERVICE_ITEMS.map((service) => (
              <div key={service.title} className="services-single main">
                <div className="services-card-name-wrapper">
                  <a href="#cta" className={service.titleClass}>
                    {service.title}
                  </a>
                </div>
                <div className="services-typography-image-wrapper">
                  <div className="services-typography">
                    <div className="services-description-wrapper">
                      <p className="services-description color-change">{service.description}</p>
                    </div>
                    <div className={service.featuresClass}>
                      {service.features.map((feat) => (
                        <div key={feat} className="services-features-name color-change">
                          {feat}
                        </div>
                      ))}
                    </div>
                  </div>
                  <a href="#cta" className="services-image-wrapper w-inline-block">
                    <img
                      src={service.image}
                      loading="lazy"
                      decoding="async"
                      alt={service.alt}
                      className="services-image"
                    />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="section work-section">
        <div className="container inner-container">
          <div className="work-content">
            <div className="work-card-wrapper">
              {WORK_STEPS.map((step) => (
                <div key={step.number} className="work-card reveal-card">
                  <div className="work-card-number-wrapper">
                    <div className="work-card-number">{step.number}</div>
                  </div>
                  <div className="work-card-title-description">
                    <h2 className="work-card-title">{step.title}</h2>
                    <p className="work-card-description">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div
              ref={workImgRef}
              className={`work-card-image-wrapper${revealedImages.work ? ' is-revealed' : ''}`}
            >
              <img
                src="/assets/images/service/Work-Card-Image.webp"
                srcSet="/assets/images/service/Work-Card-Image-sm.webp 420w, /assets/images/service/Work-Card-Image.webp 843w"
                sizes="(max-width: 991px) 92vw, 55vw"
                loading="lazy"
                decoding="async"
                alt="Architectural interior hallway with natural light"
                className="work-card-image"
              />
              <div className="work-card-image-shape" />
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={SERVICE_FAQ_ITEMS} />
      <CtaSection variant="service" />
    </>
  );
}
