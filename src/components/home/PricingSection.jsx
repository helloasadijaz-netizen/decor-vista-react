import { SlidePillButton } from '../common/SlidePillButton';

const PACKAGES = [
  {
    delay: '0',
    singleClass: 'pricing-single reveal-card starter-card',
    nameClass: 'pricing-name',
    descClass: 'pricing-description',
    priceClass: 'pricing-price',
    packClass: 'pricing-pack-name',
    featTextClass: 'pricing-features-list-item-text',
    icon: '/assets/images/6934370e6cb21d693405d4ae_Pricing%20Features%20List%20Item%20Icon.svg',
    name: 'STARTER PACKAGE',
    description: 'Best for small updates or single-room refreshes',
    price: '$299',
    features: [
      '1-hour virtual consultation',
      'Mood board & style direction',
      'Color palette and material ideas',
      'Shopping list with furniture links',
      'One revision included',
    ],
    ctaLabel: 'Starter Package',
    buttonClass: 'pricing-package-button starter-button',
    to: '/pricing/starter-package',
  },
  {
    delay: '180',
    singleClass: 'pricing-single reveal-card middle standard-card',
    nameClass: 'pricing-name color-change',
    descClass: 'pricing-description color-change',
    priceClass: 'pricing-price color-change',
    packClass: 'pricing-pack-name color-change',
    featTextClass: 'pricing-features-list-item-text color-change',
    icon: '/assets/images/69343b0e2876e117796f170a_Pricing%20Features%20List%20Item%20White%20Icon.svg',
    name: 'STANDARD PACKAGE',
    description: 'Ideal for full-room design and planning',
    price: '$899',
    features: [
      'All Starter features',
      'Scaled floor plan & layout',
      'Curated furniture and d\u00e9cor list',
      'Product sourcing and links',
      'Two revisions included',
    ],
    ctaLabel: 'Standard Package',
    buttonClass: 'pricing-package-button standard-button',
    to: '/pricing/standard-package',
  },
  {
    delay: '360',
    singleClass: 'pricing-single reveal-card premium-card',
    nameClass: 'pricing-name',
    descClass: 'pricing-description',
    priceClass: 'pricing-price',
    packClass: 'pricing-pack-name',
    featTextClass: 'pricing-features-list-item-text',
    icon: '/assets/images/6934370e6cb21d693405d4ae_Pricing%20Features%20List%20Item%20Icon.svg',
    name: 'PREMIUM PACKAGE',
    description: 'Tailored, turnkey service from start to finish',
    price: '$1299',
    features: [
      'All Standard features',
      'On-site consultation and styling',
      'Contractor coordination & oversight',
      'Custom design elements (built-ins, etc.)',
      'Unlimited revisions included',
    ],
    ctaLabel: 'Premium Package',
    buttonClass: 'pricing-package-button premium-button',
    to: '/pricing/premium-package',
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="section pricing">
      <div className="container">
        <div className="section-title-wrapper">
          <div className="overflow-hidden">
            <h2 className="section-title mb20px reveal-fade-up reveal-text">Our Pricing Packages</h2>
          </div>
          <div className="overflow-hidden">
            <p className="section-description pricing reveal-fade-up">
              Choose the design experience that fits your space, style, and budget. Each package is crafted to
              deliver value and clarity from quick updates to full-service transformations.
            </p>
          </div>
        </div>

        <div className="pricing-content">
          <div className="w-layout-grid pricing-grid">
            {PACKAGES.map((pkg) => (
              <div key={pkg.name} className="pricing-card reveal-fade-up" data-reveal-delay={pkg.delay}>
                <div className="pricing-collection-list-wrapper w-dyn-list">
                  <div role="list" className="pricing-collection-list w-dyn-items">
                    <div role="listitem" className="pricing-collection-item w-dyn-item">
                      <div className={pkg.singleClass}>
                        <div className="pricing-top-content">
                          <div className="pricing-name-description">
                            <h2 className={pkg.nameClass}>{pkg.name}</h2>
                            <p className={pkg.descClass}>{pkg.description}</p>
                          </div>
                          <div className="pricing-price-pack-name">
                            <div className={pkg.priceClass}>{pkg.price}</div>
                            <div className={pkg.packClass}>/ room</div>
                          </div>
                          <ul role="list" className="pricing-features-list">
                            {pkg.features.map((feat) => (
                              <li key={feat} className="pricing-features-list-item">
                                <img
                                  src={pkg.icon}
                                  loading="lazy"
                                  alt="Included"
                                  className="pricing-features-list-item-icon"
                                />
                                <div className={pkg.featTextClass}>{feat}</div>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="pricing-bottom-content">
                          <div className="pricing-button-wrapper">
                            <SlidePillButton
                              label={pkg.ctaLabel}
                              to={pkg.to}
                              baseClass="primary-button"
                              variant="text-only"
                              showArrow={false}
                              className={pkg.buttonClass}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
