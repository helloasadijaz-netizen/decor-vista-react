import { Link } from 'react-router-dom';

const RIGHT_PORTFOLIO_ITEMS = [
  {
    to: '/projects/cosy-layers',
    image: '/assets/images/69413f2072998bd71dc52aa2_Home%20Project%20Image2.webp',
    smImage: '/assets/images/69413f2072998bd71dc52aa2_Home%20Project%20Image2-sm.webp',
    alt: 'Cosy Layers',
    title: 'Cosy Layers',
  },
  {
    to: '/projects/creating-stories-space',
    image: '/assets/images/69413ee96ed9125c3487739d_Home%20Project%20Image1.webp',
    smImage: '/assets/images/69413ee96ed9125c3487739d_Home%20Project%20Image1-sm.webp',
    alt: 'Creating stories Space',
    title: 'Creating stories Space',
  },
];

export function PortfolioShowcaseSection() {
  return (
    <section id="portfolio" className="section portfolio-section">
      <div className="container">
        <div className="section-title-wrapper portfolio">
          <div className="overflow-hidden">
            <h2 className="section-title mb20px portfolio reveal-fade-up reveal-text">
              Take a look at our portfolio to get an best idea of the quality
            </h2>
          </div>
          <div className="overflow-hidden">
            <p className="section-description large-text portfolio reveal-fade-up">
              With an emphasis on harmonizing functionality and aesthetics, Our portfolio showcases a diverse
              array of interior design projects that encapsulate unique visions and tailored solutions.
            </p>
          </div>
        </div>

        <div className="portfolio-content reveal-fade-up">
          <div className="portfolio-left-content">
            <div className="portfolio-left-collection-list-wrapper w-dyn-list">
              <div role="list" className="portfolio-left-collection-list w-dyn-items">
                <div role="listitem" className="portfolio-left-collection-item w-dyn-item">
                  <div className="portfolio-single">
                    <Link
                      aria-label="image"
                      to="/projects/new-in-rochester-silverware"
                      className="portfolio-image-wrapper w-inline-block"
                    >
                      <img
                        src="/assets/images/69413f3c7c447b3684c361dc_Home%20Project%20Image3.webp"
                        srcSet="/assets/images/69413f3c7c447b3684c361dc_Home%20Project%20Image3-sm.webp 420w, /assets/images/69413f3c7c447b3684c361dc_Home%20Project%20Image3.webp 706w"
                        sizes="(max-width: 767px) 92vw, 55vw"
                        loading="lazy"
                        decoding="async"
                        alt="New in Rochester Silverware"
                        className="portfolio-image left"
                      />
                      <img
                        src="/assets/images/694c44aa5e67595b0548c442_Image%20Shape.png"
                        loading="lazy"
                        alt="Shape"
                        className="image-shape"
                      />
                    </Link>
                    <div className="portfolio-typography">
                      <a href="#" className="portfolio-name">
                        New in Rochester Silverware
                      </a>
                    </div>
                    <Link
                      to="/projects/new-in-rochester-silverware"
                      className="portfolio-arrow-wrapper w-inline-block"
                    >
                      <img
                        src="/assets/images/6941448efe69437f843c26d8_Portfolio%20Arrow%20Icon.svg"
                        loading="lazy"
                        alt="Arrow"
                        className="portfolio-arrow-icon"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="portfolio-right-content">
            <div className="portfolio-right-collection-list-wrapper w-dyn-list">
              <div role="list" className="portfolio-right-collection-list w-dyn-items">
                {RIGHT_PORTFOLIO_ITEMS.map((item) => (
                  <div key={item.to} role="listitem" className="portfolio-right-collection-item w-dyn-item">
                    <div className="portfolio-single">
                      <Link
                        aria-label="image"
                        to={item.to}
                        className="portfolio-image-wrapper right-card w-inline-block"
                      >
                        <img
                          src={item.image}
                          srcSet={`${item.smImage} 420w, ${item.image} 558w`}
                          sizes="(max-width: 767px) 92vw, 44vw"
                          loading="lazy"
                          decoding="async"
                          alt={item.alt}
                          className="portfolio-image right"
                        />
                      </Link>
                      <div className="portfolio-typography">
                        <Link to={item.to} className="portfolio-name">
                          {item.title}
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
