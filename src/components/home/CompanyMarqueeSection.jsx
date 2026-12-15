const COMPANY_LOGOS = [
  '/assets/images/694244d4e17011e42ec3ab80_Company%20Image1.svg',
  '/assets/images/694244d4196b2520472c4026_Company%20Image2.svg',
  '/assets/images/694244d45f1427d975f9d359_Company%20Image3.svg',
  '/assets/images/694244d48f258be8ed4dc884_Company%20Image4.svg',
  '/assets/images/694244d56236fc69d9d27340_Company%20Image5.svg',
];

export function CompanyMarqueeSection() {
  return (
    <section className="section company">
      <div className="container">
        <div className="company-section-title-wrapper reveal-fade-up">
          <img
            src="/assets/images/6942432964628e03d59eacbb_Company%20Section%20Title%20Line.svg"
            loading="lazy"
            alt="Line"
            className="company-section-title-line"
          />
          <div className="company-section-title">Trusted Companies</div>
          <img
            src="/assets/images/6942432964628e03d59eacbb_Company%20Section%20Title%20Line.svg"
            loading="lazy"
            alt="Line"
            className="company-section-title-line"
          />
        </div>
        <div className="company-content reveal-fade-up">
          <div className="company-ticker">
            <div className="company-ticker-content">
              {[0, 1, 2].map((trackIdx) => (
                <div key={trackIdx} className="company-inner-ticker-wrapper">
                  {COMPANY_LOGOS.map((src, logoIdx) => (
                    <img
                      key={`${trackIdx}-${logoIdx}`}
                      src={src}
                      loading="lazy"
                      alt="Company Image"
                      className="company-image"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
