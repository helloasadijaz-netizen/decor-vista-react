import { Link, useLocation } from 'react-router-dom';

export function Footer() {
  const { pathname } = useLocation();
  const isHome = pathname === '/' || pathname === '/index' || pathname === '/index.html';
  const isAbout = pathname === '/about-us' || pathname === '/about';
  const isService = pathname === '/service' || pathname === '/services';
  const isBlog = pathname === '/blog' || pathname === '/blogs';

  const scrollToTop = (e) => {
    if (!isHome) return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToCta = (e) => {
    if (isBlog) return;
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
                          src="/assets/logo/logo-white.png"
                          loading="lazy"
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
                          src="/assets/logo/logo-white.png"
                          loading="lazy"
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
                        <a
                          href="https://greeninterior.webflow.io/blog/the-art-of-kitchen-arrangement"
                          className="footer-menu-text-link"
                        >
                          Blog Details
                        </a>
                      </li>
                      <li className="footer-menu-list-item">
                        <a
                          href="https://greeninterior.webflow.io/projects/new-in-rochester-silverware"
                          className="footer-menu-text-link"
                        >
                          Project Details
                        </a>
                      </li>
                      <li className="footer-menu-list-item">
                        <a
                          href="https://greeninterior.webflow.io/pricing/starter-package"
                          className="footer-menu-text-link"
                        >
                          Pricing Details
                        </a>
                      </li>
                      <li className="footer-menu-list-item">
                        {isBlog ? (
                          <Link to="/#cta" className="footer-menu-text-link">
                            Contact Us
                          </Link>
                        ) : (
                          <a href="#cta" className="footer-menu-text-link" onClick={scrollToCta}>
                            Contact Us
                          </a>
                        )}
                      </li>
                      <li className="footer-menu-list-item">
                        <a
                          href="https://greeninterior.webflow.io/product/luma-comfort-chair"
                          className="footer-menu-text-link"
                        >
                          Shop Details
                        </a>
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
                  . Powered by{' '}
                  <a
                    href="https://webflow.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="footer-details-text-link"
                  >
                    Webflow
                  </a>
                  .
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
            <img
              src="/assets/logo/decor-vista-wordmark.svg"
              loading="lazy"
              alt="Decor Vista"
              className="footer-details-logo"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
