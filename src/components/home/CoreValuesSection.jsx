const CORE_VALUES = [
  {
    icon: '/assets/images/693444c2d46a2559293af2db_Core%20Values%20Card%20Icon1.svg',
    title: 'Craftsmanship',
    description:
      'Every detail reflects quality, precision, and creativity, shaping interiors built to last.',
  },
  {
    icon: '/assets/images/693444c26c7b26f27c3c7e7b_Core%20Values%20Card%20Icon2.svg',
    title: 'Collaboration',
    description:
      'We design through dialogue, turning ideas into meaningful spatial experiences.',
  },
  {
    icon: '/assets/images/693444c22d3f9984e2e4a41a_Core%20Values%20Card%20Icon3.svg',
    title: 'Sustainability',
    description:
      'We design with care, using materials and methods that inspire longevity.',
  },
];

export function CoreValuesSection() {
  return (
    <section id="about" className="section core-values">
      <div className="container">
        <div className="section-title-wrapper mb60">
          <div className="overflow-hidden">
            <h2 className="section-title core-values reveal-fade-up reveal-text">What we believe in</h2>
          </div>
          <div className="overflow-hidden">
            <p className="section-description core-values reveal-fade-up">
              We craft interiors that balance comfort, beauty, and purpose{'\u00a0'} creating spaces that feel
              effortless and timeless.
            </p>
          </div>
        </div>

        <div className="core-values-content">
          <div className="w-layout-grid core-values-grid">
            {CORE_VALUES.map((item) => (
              <div key={item.title} className="core-values-card reveal-card reveal-fade-up">
                <div className="core-values-card-icon-wrap">
                  <img src={item.icon} loading="lazy" alt="Core Values Card Icon" className="core-values-card-icon" />
                </div>
                <div className="core-values-card-title-description">
                  <div className="core-values-card-title">{item.title}</div>
                  <p className="core-values-card-description">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
