import { SlidePillButton } from '../components/common/SlidePillButton';
import { useDocumentBody } from '../hooks/useDocumentBody';

export function PlaceholderPage({
  code = '',
  heading = 'Coming Soon',
  description = 'This Decor Vista page is currently being prepared. Explore our curated portfolio, services, and design journal in the meantime.',
}) {
  useDocumentBody({
    title: `${heading} \u2014 Decor Vista | Interior Design & Home Styling`,
    description,
    bodyClassName: '',
  });

  return (
    <section
      className="section"
      style={{
        paddingTop: '180px',
        paddingBottom: '120px',
        backgroundColor: 'var(--bg-color)',
        color: 'var(--text-color)',
      }}
    >
      <div className="container">
        <div
          style={{
            maxWidth: '720px',
            margin: '0 auto',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '24px',
          }}
        >
          {code && (
            <div
              style={{
                fontFamily: '"Bayon", sans-serif',
                fontSize: '72px',
                lineHeight: 0.9,
                letterSpacing: '0.02em',
                color: 'var(--primary)',
              }}
            >
              {code}
            </div>
          )}
          <h1 className="section-title" style={{ marginBottom: 0 }}>
            {heading}
          </h1>
          <p className="section-description" style={{ marginBottom: '12px' }}>
            {description}
          </p>
          <SlidePillButton label="Back to Home" to="/" variant="dark" />
        </div>
      </div>
    </section>
  );
}
