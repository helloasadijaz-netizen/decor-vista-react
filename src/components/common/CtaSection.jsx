import { useState } from 'react';

const CTA_CARDS = [
  {
    cardClass: 'card-one',
    icon: '/assets/images/693096d31a7db79e312a8a30_CTA Card Icon1.svg',
    title: 'Workspace Flow',
    image: '/assets/images/69309779a43384307b3ecc1f_CTA Card Image1.webp',
    alt: 'Workspace Flow interior',
  },
  {
    cardClass: 'card-two',
    icon: '/assets/images/693096d33d9e58d8e00d51d0_CTA Card Icon2.svg',
    title: 'Workspace Harmony',
    image: '/assets/images/69309779bab38819e030b4d6_CTA Card Image2.webp',
    alt: 'Workspace Harmony interior',
  },
  {
    cardClass: 'card-three',
    icon: '/assets/images/693096d3200ebdf39870d668_CTA Card Icon3.svg',
    title: 'Eco Harmony',
    image: '/assets/images/69309779e091641d1447b401_CTA Card Image3.webp',
    alt: 'Eco Harmony interior',
  },
  {
    cardClass: 'card-four',
    icon: '/assets/images/693096d38646ffc157668aa2_CTA Card Icon4.svg',
    title: 'Luxe Minimalism',
    image: '/assets/images/693097792b4e9783bb5b7262_CTA Card Image4.webp',
    alt: 'Luxe Minimalism interior',
  },
];

export function CtaSection({ variant = 'default' }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serviceFeedback, setServiceFeedback] = useState({ type: '', text: '' });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (variant === 'service') {
      const f = firstName.trim();
      const l = lastName.trim();
      const em = email.trim();
      if (!f || !l) {
        setServiceFeedback({
          type: 'error',
          text: 'Please enter both your first and last name.',
        });
        return;
      }
      if (!em || !emailRegex.test(em)) {
        setServiceFeedback({
          type: 'error',
          text: 'Please enter a valid email address.',
        });
        return;
      }
      setServiceFeedback({
        type: 'ok',
        text: 'Form validation passed. Connect a backend endpoint or mail handler to receive submissions.',
      });
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section data-w-id="5a5d0110-4c50-5fba-14b4-0e45f945ef1f" id="cta" className="section cta">
      <div className="cta-main">
        <div className="container">
          <div className="cta-content">
            <div className="cta-title-wrapper">
              <h2 data-w-id="5a5d0110-4c50-5fba-14b4-0e45f945ef23" className="cta-title reveal-fade-up">
                Get in touch
              </h2>
            </div>

            <div className="cta-form-wrapper">
              <div data-w-id="5a5d0110-4c50-5fba-14b4-0e45f945ef26" className="cta-form-block w-form reveal-fade-up">
                {submitted ? (
                  <div
                    style={{
                      backgroundColor: '#26382D',
                      color: '#FFFFFF',
                      border: '2px solid #C5A56A',
                      borderRadius: '20px',
                      padding: '30px',
                      textAlign: 'center',
                      boxShadow: '0 16px 40px rgba(38, 56, 45, 0.2)',
                      animation: 'fadeIn 0.4s ease',
                    }}
                  >
                    <h4
                      style={{
                        fontFamily: "'Bayon', sans-serif",
                        fontSize: '26px',
                        color: '#C5A56A',
                        marginBottom: '8px',
                      }}
                    >
                      THANK YOU!
                    </h4>
                    <p style={{ fontSize: '15px', color: '#E9E2D5', margin: 0, lineHeight: 1.6 }}>
                      Your inquiry has been received by Decor Vista. Our interior stylists will contact you within 24
                      hours.
                    </p>
                  </div>
                ) : (
                  <form
                    id={variant === 'service' ? 'dv-service-contact-form' : 'wf-form-Email-Form'}
                    name="wf-form-Email-Form"
                    className="cta-form"
                    onSubmit={handleSubmit}
                    noValidate={variant === 'service'}
                  >
                    <div className="cta-form-flex">
                      <div className="cta-form-single">
                        <label htmlFor="First-Name" className="cta-form-text-block">
                          First Name
                        </label>
                        <input
                          className="cta-form-input-field w-input"
                          maxLength={256}
                          name="First-Name"
                          placeholder="Your first name"
                          type="text"
                          id="First-Name"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="cta-form-single">
                        <label htmlFor="Last-Name" className="cta-form-text-block">
                          Last Name
                        </label>
                        <input
                          className="cta-form-input-field w-input"
                          maxLength={256}
                          name="Last-Name"
                          placeholder="Your last name"
                          type="text"
                          id="Last-Name"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="cta-form-flex">
                      <div className="cta-form-single">
                        <label htmlFor="Email" className="cta-form-text-block">
                          Email
                        </label>
                        <input
                          className="cta-form-input-field w-input"
                          maxLength={256}
                          name="Email"
                          placeholder={variant === 'service' ? 'Your email address' : 'Your first name'}
                          type="email"
                          id="Email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="cta-form-single">
                      <label htmlFor="field" className="cta-form-text-block">
                        Message
                      </label>
                      <textarea
                        id="field"
                        name="field"
                        maxLength={5000}
                        placeholder="Write your message here"
                        className="cta-form-textarea w-input"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                    </div>

                    <input
                      type="submit"
                      className="submit-button w-button"
                      value={isSubmitting ? 'Submitting...' : 'Get Started'}
                      disabled={isSubmitting}
                      style={isSubmitting ? { opacity: 0.6 } : undefined}
                    />

                    {variant === 'service' && (
                      <div
                        id="dv-service-form-feedback"
                        className={`dv-service-form-feedback${serviceFeedback.type === 'error' ? ' is-error' : ''}`}
                        aria-live="polite"
                      >
                        {serviceFeedback.text}
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {CTA_CARDS.map((card) => (
          <div key={card.cardClass} className={`cta-card ${card.cardClass} reveal-card`}>
            <div className="cta-card-icon-title-wrapper">
              <div className="cta-card-icon-wrapper">
                <img src={card.icon} loading="lazy" alt="CTA Card Icon" />
              </div>
              <div className="cta-card-title">{card.title}</div>
            </div>
            <div className="cta-card-image-wrapper">
              <img src={card.image} loading="lazy" alt={card.alt} className="cta-card-image" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
