const SERVICES_LIST = [
  {
    wrapperClass: 'services-single one',
    featuresClass: 'services-features-wrapper',
    title: 'Residential Interior',
    description:
      'We design refined, functional living spaces that blend comfort, light, and texture to create homes that truly reflect their owners.',
    features: ['Apartment', 'Villa', 'Modern Homes', 'Renovation', 'Custom Furniture', 'Minimal Design'],
    image: '/assets/images/6942850b46da3c29bafaaeac_Services%20Image4.webp',
    alt: 'Design Stories',
  },
  {
    wrapperClass: 'services-single two',
    featuresClass: 'services-features-wrapper two',
    title: 'Commercial Spaces',
    description:
      'From workspaces to hospitality interiors, we build environments that inspire creativity, productivity, and connection through thoughtful spatial planning.',
    features: ['Offices', 'Caf\u00e9s', 'Restaurants', 'Retail Stores', 'Co-working', 'Studios'],
    image: '/assets/images/69428508d75e26a12bee9458_Services%20Image3.webp',
    alt: 'Services Image',
  },
  {
    wrapperClass: 'services-single three',
    featuresClass: 'services-features-wrapper',
    title: 'Renovation & Remodeling',
    description:
      'Transform your existing spaces with fresh concepts, curated materials, and modern craftsmanship that breathe new life into every corner.',
    features: ['Remodeling', 'Extensions', 'Upgrades', 'Material Selection', 'Space Planning', 'Lighting Design'],
    image: '/assets/images/69428504f5e1b2e4328d5e32_Services%20Image2.webp',
    alt: 'Services Image',
  },
  {
    wrapperClass: 'services-single four',
    featuresClass: 'services-features-wrapper four',
    title: 'Furniture & Styling',
    description:
      'We curate bespoke furniture, decor, and finishes that bring cohesion, personality, and warmth to every project.',
    features: ['Furniture Design', 'Lighting', 'Color Palette', 'Decor', 'Art', 'Styling'],
    image: '/assets/images/694284e9882e925d4566145b_Services%20Image1.webp',
    alt: 'Services Image',
  },
];

export function ServicesShowcaseSection() {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-title-wrapper mb60">
          <div className="overflow-hidden">
            <h2 className="section-title services reveal-fade-up reveal-text">
              Transforming Spaces, Elevating Experiences
            </h2>
          </div>
          <div className="overflow-hidden">
            <p className="section-description services reveal-fade-up">
              From concept to completion, we create interiors that blend functionality, emotion, and
              artistry—tailored to reflect your lifestyle and story.
            </p>
          </div>
        </div>

        <div className="services-content reveal-fade-up">
          {SERVICES_LIST.map((service) => (
            <div key={service.title} className={service.wrapperClass}>
              <div className="services-card-name-wrapper">
                <a href="#contact" className="services-card-title-link">
                  {service.title}
                </a>
              </div>
              <div className="services-typography-image-wrapper">
                <div className="services-typography">
                  <div className="services-description-wrapper">
                    <p className="services-description">{service.description}</p>
                  </div>
                  <div className={service.featuresClass}>
                    {service.features.map((feat) => (
                      <div key={feat} className="services-features-name">
                        {feat}
                      </div>
                    ))}
                  </div>
                </div>
                <a href="#" className="services-image-wrapper w-inline-block">
                  <img src={service.image} loading="lazy" decoding="async" alt={service.alt} className="services-image" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
