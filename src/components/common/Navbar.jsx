import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { isOpen: cartOpen, items, openCart, closeCart } = useCart();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [homeScrollSection, setHomeScrollSection] = useState('#hero');

  const menuRef = useRef(null);
  const menuBtnRef = useRef(null);
  const dropdownRef = useRef(null);
  const closeTimerRef = useRef(null);

  const isHome = pathname === '/' || pathname === '/index' || pathname === '/index.html';
  const isAbout = pathname === '/about-us' || pathname === '/about';
  const isService = pathname === '/service' || pathname === '/services';
  const isBlog = pathname === '/blog' || pathname === '/blogs';

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  // Preserve Home section scroll highlighting when on "/"
  useEffect(() => {
    if (!isHome) return undefined;
    const onScroll = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      const sections = document.querySelectorAll('section[id], div[id]');
      let currentId = '';
      sections.forEach((sec) => {
        const top = sec.offsetTop - 120;
        const height = sec.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
          currentId = sec.getAttribute('id');
        }
      });
      if (currentId) setHomeScrollSection(`#${currentId}`);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  // Close mobile menu and mega menu on click outside or Escape
  useEffect(() => {
    const onDocClick = (e) => {
      if (
        menuRef.current &&
        menuBtnRef.current &&
        !menuRef.current.contains(e.target) &&
        !menuBtnRef.current.contains(e.target)
      ) {
        setMobileOpen(false);
      }
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const cancelMegaClose = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleMegaMouseEnter = () => {
    if (typeof window !== 'undefined' && !window.matchMedia('(min-width: 992px)').matches) return;
    cancelMegaClose();
    setMegaOpen(true);
  };

  const handleMegaMouseLeave = () => {
    if (typeof window !== 'undefined' && !window.matchMedia('(min-width: 992px)').matches) return;
    cancelMegaClose();
    closeTimerRef.current = window.setTimeout(() => setMegaOpen(false), 120);
  };

  const scrollToHash = (hash, e) => {
    if (e) e.preventDefault();
    const targetId = hash.replace(/^#/, '');
    const target = document.getElementById(targetId);
    if (target) {
      const top = target.getBoundingClientRect().top + window.pageYOffset - 85;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      setMobileOpen(false);
      setMegaOpen(false);
    } else {
      navigate(`/${hash}`);
    }
  };

  const getCtaHref = () => (isBlog ? '/#cta' : '#cta');

  const handleContactClick = (e) => {
    if (isBlog) return; // Let Link/navigate take us to /#cta cleanly
    scrollToHash('#cta', e);
  };

  return (
    <div
      data-w-id="d61669d5-debc-0a57-0015-2bfef0519343"
      role="banner"
      className="navbar w-nav dv-hero-nav"
    >
      <div className="container">
        <div className="navabr-content">
          <div className="navabr-wrapper">
            <div className="navabr-logo-wrapper">
              {isHome ? (
                <a
                  href="#hero"
                  className="navabr-logo w-nav-brand"
                  aria-label="Decor Vista"
                  onClick={(e) => scrollToHash('#hero', e)}
                >
                  <img
                    src="/assets/logo.png"
                    loading="eager"
                    alt="Decor Vista"
                    className="navabr-logo-image decor-vista-nav-logo"
                  />
                </a>
              ) : (
                <Link to="/" className="navabr-logo w-nav-brand" aria-label="Decor Vista">
                  <img
                    src="/assets/logo.png"
                    loading="eager"
                    alt="Decor Vista"
                    className="navabr-logo-image decor-vista-nav-logo"
                  />
                </Link>
              )}
            </div>

            <nav
              ref={menuRef}
              role="navigation"
              className={`navbar-menu w-nav-menu${mobileOpen ? ' open' : ''}`}
            >
              {isHome ? (
                <a
                  href="#hero"
                  className={`nav-link w-nav-link${homeScrollSection === '#hero' ? ' w--current' : ''}`}
                  aria-current={homeScrollSection === '#hero' ? 'page' : undefined}
                  onClick={(e) => scrollToHash('#hero', e)}
                >
                  Home
                </a>
              ) : (
                <Link to="/" className="nav-link w-nav-link">
                  Home
                </Link>
              )}

              <Link
                to="/about-us"
                className={`nav-link w-nav-link${isAbout || (isHome && homeScrollSection === '#about') ? ' w--current' : ''}`}
                aria-current={isAbout ? 'page' : undefined}
              >
                About
              </Link>

              <Link
                to="/service"
                className={`nav-link w-nav-link${isService || (isHome && homeScrollSection === '#services') ? ' w--current' : ''}`}
                aria-current={isService ? 'page' : undefined}
              >
                Service
              </Link>

              <Link
                to="/blog"
                className={`nav-link w-nav-link${isBlog || (isHome && homeScrollSection === '#blog') ? ' w--current' : ''}`}
                aria-current={isBlog ? 'page' : undefined}
              >
                Blog
              </Link>

              <div
                ref={dropdownRef}
                data-delay="0"
                data-hover="true"
                data-w-id="192b3d21-960f-0820-efb3-0048480a0259"
                className={`menu-dropdown-wrapper w-dropdown${megaOpen ? ' is-open' : ''}`}
                onMouseEnter={handleMegaMouseEnter}
                onMouseLeave={handleMegaMouseLeave}
              >
                <div
                  className={`dropdown-toggle w-dropdown-toggle${megaOpen ? ' w--open' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-expanded={megaOpen}
                  aria-controls="pages-mega-menu"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setMegaOpen((prev) => !prev);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setMegaOpen((prev) => !prev);
                    }
                  }}
                >
                  <div className="dropdown-toggle-text-block">Pages</div>
                  <img
                    src="/assets/images/69561f72731e836e00c3bf75_Arrow.svg"
                    loading="lazy"
                    alt=""
                    className="dropdown-toggle-arrow"
                  />
                </div>

                <nav
                  id="pages-mega-menu"
                  className={`dropdown-column-wrapper w-dropdown-list${megaOpen ? ' w--open' : ''}`}
                  aria-label="Pages menu"
                >
                  <div className="dropdown-pd">
                    <div className="dropdown-menu-flex">
                      <div className="dropdown-menu-single">
                        <div className="dropdown-menu-title-wrapper">
                          <div className="dropdown-menu-title">Main pages</div>
                        </div>
                        <ul role="list" className="dropdown-menu-list">
                          <li className="dropdown-menu-list-item">
                            <Link
                              to="/about-us"
                              className={`dropdown-menu-text-link${isAbout ? ' w--current' : ''}`}
                              aria-current={isAbout ? 'page' : undefined}
                            >
                              About
                            </Link>
                          </li>
                          <li className="dropdown-menu-list-item">
                            <Link to="/project" className="dropdown-menu-text-link">
                              Project
                            </Link>
                          </li>
                          <li className="dropdown-menu-list-item">
                            <Link
                              to="/service"
                              className={`dropdown-menu-text-link${isService ? ' w--current' : ''}`}
                              aria-current={isService ? 'page' : undefined}
                            >
                              Service
                            </Link>
                          </li>
                          <li className="dropdown-menu-list-item">
                            <Link to="/pricing" className="dropdown-menu-text-link">
                              Pricing
                            </Link>
                          </li>
                          <li className="dropdown-menu-list-item">
                            <Link
                              to="/blog"
                              className={`dropdown-menu-text-link${isBlog ? ' w--current' : ''}`}
                              aria-current={isBlog ? 'page' : undefined}
                            >
                              Blog
                            </Link>
                          </li>
                          <li className="dropdown-menu-list-item">
                            <Link to="/shop" className="dropdown-menu-text-link">
                              Shop
                            </Link>
                          </li>
                        </ul>
                      </div>

                      <div className="dropdown-menu-line" />

                      <div className="dropdown-menu-single">
                        <div className="dropdown-menu-title-wrapper">
                          <div className="dropdown-menu-title">Inner pages</div>
                        </div>
                        <ul role="list" className="dropdown-menu-list">
                          <li className="dropdown-menu-list-item">
                            <a
                              href="https://greeninterior.webflow.io/projects/new-in-rochester-silverware"
                              className="dropdown-menu-text-link"
                            >
                              Project Details
                            </a>
                          </li>
                          <li className="dropdown-menu-list-item">
                            <a
                              href="https://greeninterior.webflow.io/blog/the-art-of-kitchen-arrangement"
                              className="dropdown-menu-text-link"
                            >
                              Blog Details
                            </a>
                          </li>
                          <li className="dropdown-menu-list-item">
                            <a
                              href="https://greeninterior.webflow.io/pricing/starter-package"
                              className="dropdown-menu-text-link"
                            >
                              Pricing Details
                            </a>
                          </li>
                          <li className="dropdown-menu-list-item">
                            <a
                              href="https://greeninterior.webflow.io/product/luma-comfort-chair"
                              className="dropdown-menu-text-link"
                            >
                              Shop Details
                            </a>
                          </li>
                          <li className="dropdown-menu-list-item">
                            {isBlog ? (
                              <Link to="/#cta" className="dropdown-menu-text-link">
                                Contact Us
                              </Link>
                            ) : (
                              <a
                                href={getCtaHref()}
                                className="dropdown-menu-text-link"
                                onClick={handleContactClick}
                              >
                                Contact Us
                              </a>
                            )}
                          </li>
                        </ul>
                      </div>

                      <div className="dropdown-menu-line" />

                      <div className="dropdown-menu-single">
                        <div className="dropdown-menu-title-wrapper">
                          <div className="dropdown-menu-title">Utility pages</div>
                        </div>
                        <ul role="list" className="dropdown-menu-list">
                          <li className="dropdown-menu-list-item">
                            <Link to="/utility-pages/style-guide" className="dropdown-menu-text-link">
                              Style guide
                            </Link>
                          </li>
                          <li className="dropdown-menu-list-item">
                            <Link to="/utility-pages/license" className="dropdown-menu-text-link">
                              License
                            </Link>
                          </li>
                          <li className="dropdown-menu-list-item">
                            <Link to="/404" className="dropdown-menu-text-link">
                              404
                            </Link>
                          </li>
                          <li className="dropdown-menu-list-item">
                            <Link to="/utility-pages/changelog" className="dropdown-menu-text-link">
                              Changelog
                            </Link>
                          </li>
                          <li className="dropdown-menu-list-item">
                            <Link to="/401" className="dropdown-menu-text-link">
                              Password
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </nav>
              </div>
            </nav>

            <div className="navabr-button-wrapper">
              <div className="w-commerce-commercecartwrapper navabr-cart" data-node-type="commerce-cart-wrapper">
                <a
                  className="w-commerce-commercecartopenlink navabr-cart-button w-inline-block"
                  role="button"
                  aria-haspopup="dialog"
                  aria-label="Open cart"
                  data-node-type="commerce-cart-open-link"
                  href="#cart"
                  onClick={(e) => {
                    e.preventDefault();
                    openCart();
                  }}
                >
                  <img
                    src="/assets/images/694ff174f038a061ddb991ca_Navabr Cart Icon.svg"
                    loading="lazy"
                    alt="Cart"
                    className="navabr-cart-icon"
                  />
                  <div className="w-commerce-commercecartopenlinkcount navabr-cart-quantity-button">
                    {items.length}
                  </div>
                </a>

                <div
                  style={{ display: cartOpen ? 'block' : 'none' }}
                  className={`w-commerce-commercecartcontainerwrapper w-commerce-commercecartcontainerwrapper--cartType-modal${cartOpen ? ' open' : ''}`}
                  data-node-type="commerce-cart-container-wrapper"
                  onClick={(e) => {
                    if (e.target === e.currentTarget) closeCart();
                  }}
                >
                  <div
                    data-node-type="commerce-cart-container"
                    role="dialog"
                    className="w-commerce-commercecartcontainer cart-container"
                  >
                    <div className="w-commerce-commercecartheader cart-header">
                      <h4 className="w-commerce-commercecartheading cart-title">Your Cart</h4>
                      <a
                        className="w-commerce-commercecartcloselink cart-close-button w-inline-block"
                        role="button"
                        aria-label="Close cart"
                        data-node-type="commerce-cart-close-link"
                        href="#close-cart"
                        onClick={(e) => {
                          e.preventDefault();
                          closeCart();
                        }}
                      >
                        <svg width="16px" height="16px" viewBox="0 0 16 16">
                          <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                            <g fillRule="nonzero" fill="#333333">
                              <polygon points="6.23223305 8 0.616116524 13.6161165 2.38388348 15.3838835 8 9.76776695 13.6161165 15.3838835 15.3838835 13.6161165 9.76776695 8 15.3838835 2.38388348 13.6161165 0.616116524 8 6.23223305 2.38388348 0.616116524 0.616116524 2.38388348 6.23223305 8" />
                            </g>
                          </g>
                        </svg>
                      </a>
                    </div>
                    <div className="w-commerce-commercecartformwrapper">
                      <div className="w-commerce-commercecartemptystate">
                        <div aria-label="This cart is empty" aria-live="polite">
                          No items found.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="primary-button-wrapper desktop">
                {isBlog ? (
                  <Link
                    data-wf--primary-button--variant="base"
                    to="/#cta"
                    className="primary-button w-inline-block"
                  >
                    <div className="primary-button-text">Get in touch</div>
                    <div className="primary-button-text abs">Get in touch</div>
                  </Link>
                ) : (
                  <a
                    data-wf--primary-button--variant="base"
                    href="#cta"
                    className="primary-button w-inline-block"
                    onClick={handleContactClick}
                  >
                    <div className="primary-button-text">Get in touch</div>
                    <div className="primary-button-text abs">Get in touch</div>
                  </a>
                )}
              </div>

              <div
                ref={menuBtnRef}
                className={`menu-button w-nav-button${mobileOpen ? ' w--open' : ''}`}
                role="button"
                tabIndex={0}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setMobileOpen((prev) => !prev);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setMobileOpen((prev) => !prev);
                  }
                }}
              >
                <div className="hamburger-menu-icon" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
