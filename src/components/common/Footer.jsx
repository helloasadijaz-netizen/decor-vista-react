import { Link, useLocation } from 'react-router-dom';

export function Footer() {
  const { pathname } = useLocation();
  const isHome = pathname === '/' || pathname === '/index' || pathname === '/index.html';
  const isAbout = pathname === '/about-us' || pathname === '/about';
  const isService = pathname === '/service' || pathname === '/services';
  const isBlog = pathname === '/blog' || pathname === '/blogs';

  const hasCtaSection = isHome || isAbout || isService;

  const scrollToTop = (e) => {
    if (!isHome) return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToCta = (e) => {
    if (!hasCtaSection) return;
    const cta = document.getElementById('cta');
    if (cta) {
      e.preventDefault();
      const top = cta.getBoundingClientRect().top + window.pageYOffset - 85;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  return (
    <section className="section footer">
      <div className="footer-content">
        <div className="footer-top-content">
          <div className="container">
            <div className="footer-typography-content">
              <div className="footer-information-menu-wrapper">
                <div className="footer-information-wrapper">
                  {isHome ? (
                    <a href="#hero" className="footer-logo-wrapper w-inline-block" onClick={scrollToTop}>
                      <div className="decor-vista-brand-lockup footer-lockup">
                        <img
                          src="/assets/logo/logo-white.webp"
                          loading="lazy"
                          decoding="async"
                          alt="Decor Vista"
                          className="footer-logo-image decor-vista-footer-logo"
                        />
                        <span className="decor-vista-footer-title">DECOR VISTA</span>
                      </div>
                    </a>
                  ) : (
                    <Link to="/" className="footer-logo-wrapper w-inline-block">
                      <div className="decor-vista-brand-lockup footer-lockup">
                        <img
                          src="/assets/logo/logo-white.webp"
                          loading="lazy"
                          decoding="async"
                          alt="Decor Vista"
                          className="footer-logo-image decor-vista-footer-logo"
                        />
                        <span className="decor-vista-footer-title">DECOR VISTA</span>
                      </div>
                    </Link>
                  )}

                  <div className="footer-information-text-wrapper">
                    <p className="footer-information-text">
                      Discover the future of interior design and home styling with Decor Vista. Effortlessly create,
                      elevate, and perfect your living spaces.
                    </p>
                  </div>

                  <div className="footer-social-media-wrapper">
                    <a
                      href="https://www.facebook.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="footer-social-media w-inline-block"
                    >
                      <img
                        src="/assets/images/694ffba54ec3f7d7d050b84c_Footer Social Media Icon1.svg"
                        loading="lazy"
                        alt="Facebook"
                        className="footer-social-media-single-icon"
                      />
                    </a>
                    <a
                      href="https://instagram.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="footer-social-media w-inline-block"
                    >
                      <img
                        src="/assets/images/694ffba635c2aa0e645bd8c1_Footer Social Media Icon2.svg"
                        loading="lazy"
                        alt="Instagram"
                        className="footer-social-media-single-icon"
                      />
                    </a>
                    <a href="#social-x" className="footer-social-media w-inline-block" onClick={(e) => e.preventDefault()}>
                      <img
                        src="/assets/images/694ffba5419b75bf755f157f_Footer Social Media Icon3.svg"
                        loading="lazy"
                        alt="X"
                        className="footer-social-media-single-icon"
                      />
                    </a>
                    <a
                      href="https://www.linkedin.com/feed/"
                      target="_blank"
                      rel="noreferrer"
                      className="footer-social-media w-inline-block"
                    >
                      <img
                        src="/assets/images/694ffba5fc6960140219cacb_Footer Social Media Icon4.svg"
                        loading="lazy"
                        alt="LinkedIn"
                        className="footer-social-media-single-icon"
                      />
                    </a>
                  </div>
                </div>

                <div className="footer-menu-wrapper">
                  <div className="footer-menu-single">
                    <div className="footer-menu-title-wrapper">
                      <div className="footer-menu-title">Main Pages</div>
                    </div>
                    <ul role="list" className="footer-menu-list">
                      <li className="footer-menu-list-item">
                        <Link
                          to="/about-us"
                          className={`footer-menu-text-link${isAbout ? ' w--current' : ''}`}
                          aria-current={isAbout ? 'page' : undefined}
                        >
                          About
                        </Link>
                      </li>
                      <li className="footer-menu-list-item">
                        <Link
                          to="/service"
                          className={`footer-menu-text-link${isService ? ' w--current' : ''}`}
                          aria-current={isService ? 'page' : undefined}
                        >
                          Services
                        </Link>
                      </li>
                      <li className="footer-menu-list-item">
                        <Link
                          to="/blog"
                          className={`footer-menu-text-link${isBlog ? ' w--current' : ''}`}
                          aria-current={isBlog ? 'page' : undefined}
                        >
                          Blog
                        </Link>
                      </li>
                      <li className="footer-menu-list-item">
                        <Link to="/project" className="footer-menu-text-link">
                          Projects
                        </Link>
                      </li>
                      <li className="footer-menu-list-item">
                        <Link to="/pricing" className="footer-menu-text-link">
                          Pricing
                        </Link>
                      </li>
                      <li className="footer-menu-list-item">
                        <Link to="/shop" className="footer-menu-text-link">
                          Shop
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="footer-menu-single">
                    <div className="footer-menu-title-wrapper">
                      <div className="footer-menu-title">Inner Pages</div>
                    </div>
                    <ul role="list" className="footer-menu-list">
                      <li className="footer-menu-list-item">
                        <span className="footer-menu-text-link dv-menu-link-static" aria-disabled="true">
                          Blog Details
                        </span>
                      </li>
                      <li className="footer-menu-list-item">
                        <span className="footer-menu-text-link dv-menu-link-static" aria-disabled="true">
                          Project Details
                        </span>
                      </li>
                      <li className="footer-menu-list-item">
                        <span className="footer-menu-text-link dv-menu-link-static" aria-disabled="true">
                          Pricing Details
                        </span>
                      </li>
                      <li className="footer-menu-list-item">
                        {hasCtaSection ? (
                          <a href="#cta" className="footer-menu-text-link" onClick={scrollToCta}>
                            Contact Us
                          </a>
                        ) : (
                          <Link to="/#cta" className="footer-menu-text-link">
                            Contact Us
                          </Link>
                        )}
                      </li>
                      <li className="footer-menu-list-item">
                        <span className="footer-menu-text-link dv-menu-link-static" aria-disabled="true">
                          Shop Details
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="footer-menu-single">
                    <div className="footer-menu-title-wrapper">
                      <div className="footer-menu-title">Utility Pages</div>
                    </div>
                    <ul role="list" className="footer-menu-list">
                      <li className="footer-menu-list-item">
                        <Link to="/404" className="footer-menu-text-link">
                          404
                        </Link>
                      </li>
                      <li className="footer-menu-list-item">
                        <Link to="/utility-pages/license" className="footer-menu-text-link">
                          License
                        </Link>
                      </li>
                      <li className="footer-menu-list-item">
                        <Link to="/utility-pages/changelog" className="footer-menu-text-link">
                          Changelog
                        </Link>
                      </li>
                      <li className="footer-menu-list-item">
                        <Link to="/utility-pages/style-guide" className="footer-menu-text-link">
                          Style Guide
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="footer-details-wrapper">
                <div className="footer-details-text">
                  Copyright © 2026{' '}
                  <Link
                    to="/"
                    aria-current={isHome ? 'page' : undefined}
                    className={`footer-details-text-link${isHome ? ' w--current' : ''}`}
                  >
                    Decor Vista
                  </Link>
                  . All rights reserved.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom-content">
          <Link
            to="/"
            aria-current={isHome ? 'page' : undefined}
            className={`footer-details-logo-wrapper w-inline-block${isHome ? ' w--current' : ''}`}
          >
            <svg
              viewBox="0 0 1408 186"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Decor Vista"
              className="footer-details-logo dv-footer-wordmark"
            >
              <text
                x="704"
                y="179"
                textAnchor="middle"
                fill="#A1A49A"
                stroke="#A1A49A"
                strokeWidth="5"
                paintOrder="stroke"
                strokeLinejoin="round"
                className="dv-footer-wordmark-svg-text"
              >
                DECOR VISTA
              </text>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
