import { useEffect, useRef, useState } from 'react';
import { CtaSection } from '../components/common/CtaSection';
import { FaqSection } from '../components/common/FaqSection';
import { SlidePillButton } from '../components/common/SlidePillButton';
import { HOME_FAQ_ITEMS } from '../data/faqData';
import { useDocumentBody } from '../hooks/useDocumentBody';
import { useScrollReveal } from '../hooks/useScrollReveal';

const MISSION_COUNTERS = [
  {
    label: 'Satisfied Clients',
    suffix: '+',
    cols: [
      { targetIdx: 7, digits: [0, 1, 2, 3, 4, 5, 6, 3, 8, 9] },
      { targetIdx: 3, digits: [0, 1, 2, 0, 4, 5, 6, 7, 8, 9] },
      { targetIdx: 7, digits: [0, 1, 2, 3, 4, 5, 6, 0, 8, 9] },
    ],
  },
  {
    label: 'Projects Completed',
    suffix: '+',
    cols: [
      { targetIdx: 6, digits: [0, 1, 2, 3, 4, 5, 7, 6, 8, 9] },
      { targetIdx: 3, digits: [0, 1, 2, 2, 4, 5, 6, 7, 8, 9] },
      { targetIdx: 7, digits: [0, 1, 2, 3, 4, 5, 6, 0, 8, 9] },
    ],
  },
  {
    label: 'Design Specialists',
    suffix: '+',
    cols: [
      { targetIdx: 7, digits: [0, 1, 2, 3, 4, 5, 6, 6, 8, 9] },
      { targetIdx: 3, digits: [0, 1, 2, 0, 4, 5, 6, 7, 8, 9] },
    ],
  },
  {
    label: 'Reviews Rating',
    decimal: true,
    suffix: '%',
    cols: [
      { targetIdx: 7, digits: [0, 1, 2, 3, 4, 5, 6, 4, 8, 9] },
      { targetIdx: 3, digits: [0, 1, 2, 8, 4, 5, 6, 7, 8, 9] },
    ],
  },
];

const HISTORY_MILESTONES = [
  {
    key: 'one',
    icon: '/assets/images/about/History-Icon-1.svg',
    iconAlt: 'Vision milestone icon',
    year: '2018',
    month: 'December',
    title: 'THE SPARK OF VISION',
    description:
      'Every journey begins with an idea and a bold step forward. We started with a shared dream to transform spaces into reflections of individuality and creativity.',
  },
  {
    key: 'two',
    icon: '/assets/images/about/History-Icon-2.svg',
    iconAlt: 'Identity milestone icon',
    year: '2019',
    month: 'July',
    title: 'CRAFTING OUR IDENTITY',
    description:
      'With each project, our process evolved into something stronger. We learned to merge innovation with elegance, shaping designs that feel purposeful and refined.',
  },
  {
    key: 'three',
    icon: '/assets/images/about/History-Icon-3.svg',
    iconAlt: 'Reach milestone icon',
    year: '2020',
    month: 'November',
    title: 'EXPANDING OUR REACH',
    description:
      'Our portfolio grew beyond borders as new collaborations emerged. From private residences to commercial interiors, our vision began to resonate globally.',
  },
  {
    key: 'four',
    icon: '/assets/images/about/History-Icon-4.svg',
    iconAlt: 'Purpose milestone icon',
    year: '2022',
    month: 'March',
    title: 'DESIGNING WITH PURPOSE',
    description:
      'We embraced sustainability as a design mindset, not a trend. Every detail was chosen with care to create interiors that balance beauty and responsibility.',
  },
  {
    key: 'five',
    icon: '/assets/images/about/History-Icon-5.svg',
    iconAlt: 'Global perspective icon',
    year: '2024',
    month: 'August',
    title: 'A GLOBAL PERSPECTIVE',
    description:
      'What began as a small team became a global collective. Today, we design meaningful spaces that inspire connection, creativity, and timeless living.',
  },
];

const ABOUT_CORE_VALUES = [
  {
    icon: '/assets/images/about/Core-Value-Icon-1.svg',
    title: 'Design Excellence',
    description:
      'Each project is crafted with artistic precision and thoughtful detail, creating spaces that embody balance, harmony, and refinement.',
  },
  {
    icon: '/assets/images/about/Core-Value-Icon-2.svg',
    title: 'Client Collaboration',
    description:
      'We listen with care and design with empathy, ensuring every interior captures the essence of your story and lifestyle.',
  },
  {
    icon: '/assets/images/about/Core-Value-Icon-3.svg',
    title: 'Innovation-Driven',
    description:
      'Every concept begins with curiosity and creativity, shaping interiors that feel modern, meaningful, and effortlessly functional.',
  },
  {
    icon: '/assets/images/about/Core-Value-Icon-4.svg',
    title: 'Attention to Detail',
    description:
      'We refine every texture, tone, and surface with purpose, creating spaces that feel cohesive, elegant, and deeply considered.',
  },
  {
    icon: '/assets/images/about/Core-Value-Icon-5.svg',
    title: 'Sustainability First',
    description:
      'Our approach blends natural materials and mindful design, creating environments that honor beauty, balance, and responsibility.',
  },
  {
    icon: '/assets/images/about/Core-Value-Icon-6.svg',
    title: 'Lasting Impact',
    description:
      'We design to inspire connection and longevity, crafting interiors that leave a memorable impression for years to come.',
  },
];

const FOCUS_CARDS = [
  {
    key: 'one',
    number: '01',
    title: 'Functionality',
    description:
      'We design spaces that support everyday life — thoughtful layouts that blend comfort, flow, and ease of use in every detail and every type of setting.',
  },
  {
    key: 'two',
    number: '02',
    title: 'Wellbeing',
    description:
      'From light to layout, every choice we make is about creating spaces that feel calm, balanced, and naturally uplifting — environments that truly support wellness.',
  },
  {
    key: 'three',
    number: '03',
    title: 'Community',
    description:
      'Spaces are meant to connect. We design environments that foster interaction, warmth, and a sense of shared belonging — built to grow relationships and trust.',
  },
  {
    key: 'four',
    number: '04',
    title: 'Inspiration',
    description:
      'Design should inspire. Our work blends texture, light, and storytelling to spark creativity and emotional connection — turning ordinary rooms into remarkable experiences.',
  },
];

const TEAM_MEMBERS = [
  {
    image: '/assets/images/about/Team-Member-1.webp',
    name: 'Lucas Bennett',
    role: 'Project Manager',
  },
  {
    image: '/assets/images/about/Team-Member-2.webp',
    name: 'Owen Carter',
    role: 'Styling & Materials Specialist',
  },
  {
    image: '/assets/images/about/Team-Member-3.webp',
    name: 'Daniel Brooks',
    role: 'Senior Interior Designer',
  },
  {
    image: '/assets/images/about/Team-Member-4.webp',
    name: 'Hannah Collins',
    role: 'Interior Designer',
  },
];

function CounterDigits({ counter }) {
  return (
    <div className={`summery-counter-wrap${counter.mb0 ? ' mb0' : ''}`}>
      {counter.cols.map((col, colIndex) => (
        <span key={colIndex} style={{ display: 'contents' }}>
          {counter.decimal && colIndex === 1 && <h2 className="number-digit">.</h2>}
          <div className="dv-counter-col" data-target-idx={col.targetIdx}>
            {col.digits.map((digit, dIndex) => (
              <h2 key={dIndex} className="number-digit">
                {digit}
              </h2>
            ))}
          </div>
        </span>
      ))}
      <h2 className="number-digit">{counter.suffix}</h2>
    </div>
  );
}

export function AboutPage() {
  useDocumentBody({
    title: 'About Us \u2014 Decor Vista | Interior Design & Home Styling',
    description:
      'Decor Vista provides modern luxury interior design and bespoke home styling solutions with timeless aesthetics and impeccable craftsmanship.',
    bodyClassName: 'dv-about-page',
  });
  useScrollReveal();

  const [heroRevealed, setHeroRevealed] = useState(false);
  const [activeFocusIdx, setActiveFocusIdx] = useState(2);
  const [photoSwitching, setPhotoSwitching] = useState(false);

  const pageRef = useRef(null);
  const timelineRef = useRef(null);
  const activeLineRef = useRef(null);
  const photoSwitchTimerRef = useRef(null);

  useEffect(() => {
    let raf1 = null;
    let raf2 = null;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setHeroRevealed(true);
      });
    });
    return () => {
      if (raf1) cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const groups = Array.from(root.querySelectorAll('[data-about-counters]'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observers = [];
    const timers = [];
    const triggeredMap = new WeakMap();

    const positionColumns = (container, animated) => {
      const cols = Array.from(container.querySelectorAll('.dv-counter-col'));
      cols.forEach((col, i) => {
        const targetIdx = parseInt(col.getAttribute('data-target-idx') || '0', 10);
        const firstDigit = col.querySelector('.number-digit');
        const stepH = firstDigit ? firstDigit.getBoundingClientRect().height || 82 : 82;
        if (!animated || reduced) {
          col.style.transition = 'none';
        } else {
          col.style.transition = `transform 1.35s cubic-bezier(0.22, 1, 0.36, 1) ${i * 95}ms`;
        }
        col.style.transform = `translate3d(0px, -${targetIdx * stepH}px, 0px)`;
      });

      const bar = container.querySelector('#dv-impact-bar');
      if (bar) {
        if (!animated || reduced) bar.style.transition = 'none';
        bar.classList.add('is-animated');
      }
    };

    groups.forEach((group) => {
      triggeredMap.set(group, false);
      const run = () => {
        if (triggeredMap.get(group)) return;
        triggeredMap.set(group, true);
        positionColumns(group, true);
      };

      const checkVisible = () => {
        const rect = group.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        return rect.top < vh * 0.94 && rect.bottom > 0;
      };

      if (checkVisible()) {
        timers.push(setTimeout(run, 180));
      } else if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                run();
                obs.disconnect();
              }
            });
          },
          { threshold: 0.12 },
        );
        obs.observe(group);
        observers.push(obs);
      } else {
        timers.push(setTimeout(run, 400));
      }
    });

    const handleScrollCheck = () => {
      groups.forEach((group) => {
        if (triggeredMap.get(group)) return;
        const rect = group.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        if (rect.top < vh * 0.94 && rect.bottom > 0) {
          triggeredMap.set(group, true);
          positionColumns(group, true);
        }
      });
    };

    const handleResize = () => {
      groups.forEach((group) => {
        if (triggeredMap.get(group)) positionColumns(group, false);
      });
    };

    window.addEventListener('scroll', handleScrollCheck, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScrollCheck);
      window.removeEventListener('resize', handleResize);
      observers.forEach((o) => o.disconnect());
      timers.forEach((t) => clearTimeout(t));
    };
  }, []);

  useEffect(() => {
    const timeline = timelineRef.current;
    const activeLine = activeLineRef.current;
    if (!timeline || !activeLine) return undefined;

    const milestones = Array.from(timeline.querySelectorAll('.history-typography-single'));
    if (!milestones.length) return undefined;

    let rafId = null;

    const update = () => {
      rafId = null;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const lineWrap = activeLine.parentElement;
      const wrapRect = lineWrap ? lineWrap.getBoundingClientRect() : timeline.getBoundingClientRect();
      const triggerY = vh * 0.58;

      const totalH = Math.max(wrapRect.height, 1);
      const progressed = Math.min(Math.max((triggerY - wrapRect.top) / totalH, 0.06), 1);
      activeLine.style.height = `${(progressed * 100).toFixed(2)}%`;

      milestones.forEach((item, idx) => {
        const badge = item.querySelector('.history-typography-icon-wrapper') || item;
        const top = badge.getBoundingClientRect().top;
        const active = idx === 0 || top <= triggerY;
        item.classList.toggle('is-active', active);
      });
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (photoSwitchTimerRef.current) clearTimeout(photoSwitchTimerRef.current);
    };
  }, []);

  const handleActivateFocus = (idx) => {
    if (idx === activeFocusIdx) return;
    setActiveFocusIdx(idx);
    setPhotoSwitching(true);
    if (photoSwitchTimerRef.current) clearTimeout(photoSwitchTimerRef.current);
    photoSwitchTimerRef.current = setTimeout(() => {
      setPhotoSwitching(false);
    }, 260);
  };

  return (
    <div ref={pageRef}>
      <section className="section about-us-banner">
        <div className="about-us-banner-container">
          <div className="about-us-banner-content">
            <div className="w-layout-grid about-us-banner-grid">
              <div className="about-us-banner-typography">
                <div className="about-us-banner-typography-content">
                  <div className="overflow-hidden">
                    <div className="about-us-banner-author-wrapper reveal-fade-up is-visible">
                      <div className="about-us-banner-author-single">
                        <img
                          src="/assets/images/69341b28882df952b8e3247c_Testimonial%20Author%20Image1.webp"
                          loading="eager"
                          decoding="async"
                          alt="Decor Vista client avatar"
                          className="about-us-banner-author-image _1st"
                        />
                        <img
                          src="/assets/images/69341b2872af76ad83ad0f23_Testimonial%20Author%20Image2.webp"
                          loading="eager"
                          decoding="async"
                          alt="Decor Vista client avatar"
                          className="about-us-banner-author-image"
                        />
                        <img
                          src="/assets/images/69341b28348fa2070d111587_Testimonial%20Author%20Image3.webp"
                          loading="eager"
                          decoding="async"
                          alt="Decor Vista client avatar"
                          className="about-us-banner-author-image"
                        />
                      </div>
                      <div className="about-us-banner-author-text">875+ happy clients</div>
                    </div>
                  </div>

                  <div className="about-us-banner-title-description">
                    <div className="overflow-hidden">
                      <h1 className="about-us-banner-title reveal-text is-visible">REDEFINING MODERN LIVING</h1>
                    </div>
                    <div className="overflow-hidden">
                      <p className="about-us-banner-description reveal-fade-up is-visible">
                        Every line, texture, and color is chosen with intention. We create interiors that speak
                        softly but leave a lasting impression.
                      </p>
                    </div>
                  </div>

                  <div className="about-us-banner-button-wrapper reveal-fade-up is-visible">
                    <SlidePillButton label="Get Started" href="#cta" variant="white" />
                  </div>
                </div>
              </div>

              <div className={`about-us-banner-image-wrap${heroRevealed ? ' is-revealed' : ''}`}>
                <img
                  src="/assets/images/about/About-Banner-Image.webp"
                  srcSet="/assets/images/about/About-Banner-Image-sm.webp 420w, /assets/images/about/About-Banner-Image.webp 692w"
                  sizes="(max-width: 991px) 95vw, 50vw"
                  loading="eager"
                  decoding="async"
                  alt="Sunlit modern dining room interior by Decor Vista"
                  className="about-us-banner-image"
                />
                <div className="about-us-banner-image-shape" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section our-mission">
        <div className="container inner-container">
          <div className="our-mission-content">
            <div className="our-mission-typography">
              <div className="our-mission-subtitle-wrapper">
                <div className="our-mission-subtitle reveal-fade-up">About Us</div>
              </div>
              <div className="our-mission-title-description">
                <div className="overflow-hidden">
                  <h2 className="our-mission-title reveal-fade-up">
                    Every space is a blank canvas — a chance to shape emotion through form, light, and
                    texture. Our work balances creativity and clarity to create meaningful, livable design.
                  </h2>
                </div>
                <div className="overflow-hidden">
                  <p className="our-mission-description-text reveal-fade-up">
                    We see every project as a true collaboration. With a foundation of trust and thoughtful
                    communication, we design spaces — from intimate homes to dynamic offices — that not only
                    express your personality but elevate your everyday experience.
                  </p>
                </div>
              </div>
            </div>

            <div className="our-mission-counter-wrapper" data-about-counters="mission">
              {MISSION_COUNTERS.map((counter, idx) => (
                <span key={counter.label} style={{ display: 'contents' }}>
                  {idx > 0 && <div className="our-mission-counter-line" />}
                  <div className="our-mission-counter-single">
                    <CounterDigits counter={counter} />
                    <div className="our-mission-counter-text">{counter.label}</div>
                  </div>
                </span>
              ))}
            </div>

            <div className="our-mission-image-content reveal-fade-up">
              <div className="our-mission-image-left-content">
                <div className="our-mission-image-left-card">
                  <div className="our-mission-location">Modern Loft, New York</div>
                  <div className="our-mission-card-price">Curated Residence</div>
                  <img
                    src="/assets/images/about/Our-Mission-Card-Image.webp"
                    loading="lazy"
                    decoding="async"
                    alt="Minimalist studio dining corner"
                    className="our-mission-card-image"
                  />
                </div>
              </div>
              <img
                src="/assets/images/about/Our-Mission-Image.webp"
                loading="lazy"
                decoding="async"
                alt="Architectural space planning session"
                className="our-mission-image"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="history" className="section history">
        <div className="container inner-container">
          <div className="history-content">
            <div className="history-section-title-wrapper">
              <div className="overflow-hidden">
                <h2 className="history-section-title reveal-fade-up">Our Journey of Design Evolution</h2>
              </div>
              <div className="overflow-hidden">
                <p className="history-section-description reveal-fade-up">
                  From humble beginnings to global recognition, our story is built on creativity,
                  collaboration, and a constant pursuit of excellence.
                </p>
              </div>
            </div>

            <div ref={timelineRef} className="history-typography" id="dv-history-timeline">
              {HISTORY_MILESTONES.map((m, idx) => (
                <div
                  key={m.key}
                  className={`history-typography-single${idx === 0 ? ' is-active' : ''}`}
                  data-milestone={idx}
                >
                  <div className={`history-typography-icon-wrapper ${m.key}`}>
                    <img src={m.icon} loading="lazy" alt={m.iconAlt} className="history-typography-icon" />
                  </div>
                  <div className="history-typography-details">
                    <div className="history-typography-date-wrapper">
                      <div className={`history-typography-date-text ${m.key}`}>{m.year}</div>
                      <div className="history-typography-date-circle" />
                      <div className={`history-typography-date-text ${m.key}`}>{m.month}</div>
                    </div>
                    <div className="history-typography-details-title-description">
                      <h2 className={`history-typography-details-title ${m.key}`}>{m.title}</h2>
                      <p className={`history-typography-details-description ${m.key}`}>{m.description}</p>
                    </div>
                  </div>
                </div>
              ))}

              <div className="history-line-wrapper">
                <div ref={activeLineRef} className="history-active-line" id="dv-history-active-line" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-core-values">
        <div className="about-core-values-content">
          <div className="about-core-values-wrapper">
            <div className="container">
              <div className="section-title-wrapper about-core-values">
                <div className="overflow-hidden">
                  <h2 className="section-title about-core-values reveal-fade-up">OUR CORE VALUES</h2>
                </div>
                <div className="overflow-hidden">
                  <p className="section-description color-change about-core-values reveal-fade-up">
                    We create with intention, designing spaces that reflect purpose, passion, and a commitment
                    to timeless beauty and innovation.
                  </p>
                </div>
              </div>

              <div className="about-core-values-card-wrapper">
                <div className="w-layout-grid about-core-values-card-grid">
                  {ABOUT_CORE_VALUES.map((item) => (
                    <div key={item.title} className="about-core-values-card reveal-card">
                      <div className="about-core-values-card-icon-wrapper">
                        <img
                          src={item.icon}
                          loading="lazy"
                          alt={item.title}
                          className="about-core-values-card-icon"
                        />
                      </div>
                      <div className="about-core-values-card-title-description">
                        <div className="about-core-values-card-title">{item.title}</div>
                        <p className="core-card-description">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section our-impact" id="our-impact">
        <div className="container inner-container">
          <div className="our-impact-content">
            <div className="our-impact-section-title-wrapper">
              <div className="overflow-hidden">
                <h2 className="section-title our-impact reveal-fade-up">The Difference Is in the Details</h2>
              </div>
              <div className="overflow-hidden">
                <p className="section-description our-impact reveal-fade-up">
                  From curated interiors to lasting recognition, our passion lies in transforming spaces
                  through vision, detail, and design excellence.
                </p>
              </div>
            </div>

            <div className="our-impact-wrapper" data-about-counters="impact">
              <div className="our-impact-card reveal-fade-up">
                <p className="our-impact-description">
                  We deliver custom interior solutions focused on style, precision, and trust—ensuring elegant
                  outcomes and a smooth journey from idea to execution.
                </p>
              </div>

              <div className="our-impact-card reveal-fade-up">
                <div className="impact-value-top-content">
                  <CounterDigits
                    counter={{
                      mb0: true,
                      suffix: '%',
                      cols: [
                        { targetIdx: 7, digits: [0, 1, 2, 3, 4, 5, 6, 9, 8, 9] },
                        { targetIdx: 3, digits: [0, 1, 2, 7, 4, 5, 6, 7, 8, 9] },
                      ],
                    }}
                  />
                  <div className="impact-value-line-wrapper">
                    <div className="impact-value-line">
                      <div className="impact-value-active-line" id="dv-impact-bar" />
                    </div>
                    <div className="impact-value-text">50%</div>
                  </div>
                </div>
                <div className="impact-value-bottom-content">
                  <p className="impact-value-description">
                    Clients value our designs, resulting in long-term trust and ongoing referrals.
                  </p>
                </div>
              </div>

              <div className="our-impact-card reveal-fade-up">
                <div className="impact-value-top-content top">
                  <CounterDigits
                    counter={{
                      mb0: true,
                      suffix: '+',
                      cols: [
                        { targetIdx: 7, digits: [0, 1, 2, 3, 4, 5, 6, 1, 8, 9] },
                        { targetIdx: 3, digits: [0, 1, 2, 2, 4, 5, 6, 7, 8, 9] },
                        { targetIdx: 7, digits: [0, 1, 2, 3, 4, 5, 6, 4, 8, 9] },
                      ],
                    }}
                  />
                  <div className="impact-value-image-wrapper">
                    <img
                      src="/assets/images/69341b28882df952b8e3247c_Testimonial%20Author%20Image1.webp"
                      loading="lazy"
                      decoding="async"
                      alt="Client portrait"
                      className="impact-value-image ml0"
                    />
                    <img
                      src="/assets/images/69341b2872af76ad83ad0f23_Testimonial%20Author%20Image2.webp"
                      loading="lazy"
                      decoding="async"
                      alt="Client portrait"
                      className="impact-value-image"
                    />
                    <img
                      src="/assets/images/69341b28348fa2070d111587_Testimonial%20Author%20Image3.webp"
                      loading="lazy"
                      decoding="async"
                      alt="Client portrait"
                      className="impact-value-image"
                    />
                    <img
                      src="/assets/images/69341b285c4ea8320a0df552_Testimonial%20Author%20Image4.webp"
                      loading="lazy"
                      decoding="async"
                      alt="Client portrait"
                      className="impact-value-image"
                    />
                  </div>
                </div>
                <div className="impact-value-bottom-content">
                  <p className="impact-value-description">
                    Daily users enjoy the spaces we&apos;ve styled—homes, offices, and beyond.
                  </p>
                </div>
              </div>

              <div className="our-impact-card reveal-fade-up">
                <div className="impact-value-top-content top">
                  <CounterDigits
                    counter={{
                      mb0: true,
                      suffix: 'k',
                      cols: [
                        { targetIdx: 7, digits: [0, 1, 2, 3, 4, 5, 6, 5, 8, 9] },
                        { targetIdx: 3, digits: [0, 1, 2, 0, 4, 5, 6, 7, 8, 9] },
                      ],
                    }}
                  />
                  <div className="square-icon-wrapper">
                    <img
                      src="/assets/images/about/Impact-Square-Icon.svg"
                      loading="lazy"
                      alt="Impact badge icon"
                      className="square-icon"
                    />
                  </div>
                </div>
                <div className="impact-value-bottom-content">
                  <p className="impact-value-description">
                    Square feet of space transformed with purpose, care, and creativity.
                  </p>
                </div>
              </div>

              <div className="our-impact-card last reveal-fade-up">
                <p className="our-impact-description last">
                  Designing interiors that reflect personality, function beautifully, and stand the test of
                  time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section focus" id="our-focus">
        <div className="container">
          <div className="section-title-wrapper our-focus reveal-fade-up">
            <h2 className="section-title mb20px">Our Focus</h2>
            <p className="section-description large-text our-focus">
              We create with intention, designing spaces that reflect purpose, passion, and a commitment to
              timeless beauty and innovation.
            </p>
          </div>

          <div className="focus-content reveal-fade-up">
            <div
              className={`our-focus-image-wrapper${photoSwitching ? ' is-switching' : ''}`}
              id="dv-focus-photo-frame"
            >
              <img
                src="/assets/images/about/Focus-Image.webp"
                loading="lazy"
                decoding="async"
                alt="Decor Vista studio collaboration over floor plans"
                className="focus-image"
              />
            </div>

            <div className="focus-wrapper" id="dv-focus-accordion">
              {FOCUS_CARDS.map((card, idx) => {
                const isActive = idx === activeFocusIdx;
                return (
                  <div
                    key={card.key}
                    className={`focus-card ${card.key}${isActive ? ' is-active' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isActive}
                    onClick={() => handleActivateFocus(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleActivateFocus(idx);
                      }
                    }}
                  >
                    <div className={`focus-card-typography ${card.key}`}>
                      <div className="focus-card-number-wrapper">
                        <div className="focus-card-number">{card.number}</div>
                      </div>
                      <div className="focus-card-title-description">
                        <h2 className="focus-card-title">{card.title}</h2>
                        <p className="focus-card-description">{card.description}</p>
                      </div>
                    </div>
                    <div className={`focus-card-single ${card.key}`}>
                      <div className="focus-card-number">{card.number}</div>
                      <div className="focus-card-single-name">{card.title}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section team-members" id="team">
        <div className="team-members-container">
          <div className="team-members-wrapper">
            <div className="section-title-wrapper">
              <div className="overflow-hidden">
                <h2 className="section-title color-change mb20 reveal-fade-up">Our Team Members</h2>
              </div>
              <div className="overflow-hidden">
                <p className="section-description large-text color-change team-member reveal-fade-up">
                  A passionate crew of designers, thinkers, and creatives—each bringing a unique eye to every
                  space we design.
                </p>
              </div>
            </div>

            <div className="team-members-card-wrapper reveal-fade-up">
              {TEAM_MEMBERS.map((member, idx) => (
                <span key={member.name} style={{ display: 'contents' }}>
                  {idx > 0 && <div className="team-members-card-line" />}
                  <div className="team-members-single">
                    <div className="team-members-image-wrapper">
                      <img
                        src={member.image}
                        loading="lazy"
                        alt={`${member.name} — ${member.role}`}
                        className="team-member-image"
                      />
                    </div>
                    <div className="team-member-typography">
                      <div className="team-member-name">{member.name}</div>
                      <div className="team-member-bio">{member.role}</div>
                    </div>
                  </div>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={HOME_FAQ_ITEMS} />
      <CtaSection variant="default" />
    </div>
  );
}
