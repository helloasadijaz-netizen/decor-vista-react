import { useEffect, useRef, useState } from 'react';
import { HOME_FAQ_ITEMS } from '../../data/faqData';
import { SlidePillButton } from './SlidePillButton';

function FaqChevronIcon() {
  return (
    <svg
      className="faq-accordion-icon"
      width="11"
      height="7"
      viewBox="0 0 11 7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5.17395 3.96614C5.17395 3.96606 5.17392 3.96598 5.17386 3.96593L1.49105 0.25803C1.14988 -0.085467 0.594227 -0.0853682 0.253175 0.25825C-0.0844488 0.598414 -0.0843525 1.14727 0.253392 1.48732L4.46445 5.72705C4.85551 6.12078 5.49239 6.12079 5.88345 5.72706L10.0945 1.48732C10.4322 1.14731 10.4322 0.598476 10.0945 0.258465C9.75354 -0.0848251 9.19825 -0.0848248 8.85728 0.258466L5.17448 3.96636C5.17428 3.96656 5.17395 3.96642 5.17395 3.96614Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function FaqSection({ items = HOME_FAQ_ITEMS }) {
  const [openIndex, setOpenIndex] = useState(null);
  const ansRefs = useRef([]);

  useEffect(() => {
    ansRefs.current.forEach((ansWrap, index) => {
      if (!ansWrap) return;
      const isOpen = index === openIndex;
      if (isOpen) {
        ansWrap.style.display = 'block';
        ansWrap.style.overflow = 'hidden';
        ansWrap.style.maxHeight = '0px';
        ansWrap.style.opacity = '0';
        ansWrap.style.transition = 'max-height 0.35s ease, opacity 0.35s ease';
        requestAnimationFrame(() => {
          ansWrap.style.maxHeight = `${ansWrap.scrollHeight + 20}px`;
          ansWrap.style.opacity = '1';
        });
      } else {
        ansWrap.style.overflow = 'hidden';
        ansWrap.style.transition = 'max-height 0.3s ease, opacity 0.3s ease';
        ansWrap.style.maxHeight = '0px';
        ansWrap.style.opacity = '0';
      }
    });
  }, [openIndex, items]);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const handleKeyDown = (event, index) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleToggle(index);
    }
  };

  return (
    <section id="faq" className="section faq">
      <div className="container">
        <div className="faq-content reveal-fade-up">
          <div className="faq-section-title-wrapper">
            <div className="faq-section-title-single">
              <h2 className="faq-section-title">Frequently Asked Questions</h2>
            </div>
            <div className="faq-button-wrapper">
              <SlidePillButton label="See More" href="#cta" className="faq-see-more-btn" />
            </div>
          </div>

          <div className="faq-wrapper">
            {items.map((item, index) => {
              const isOpen = index === openIndex;
              return (
                <div
                  key={`${item.question}-${index}`}
                  className={`faq-single-accordion-wrap reveal-card w-dropdown${isOpen ? ' active' : ''}`}
                >
                  <div
                    className={`faq-accordion-link w-dropdown-toggle${isOpen ? ' w--open' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onClick={() => handleToggle(index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                  >
                    <div className="faq-accordion-title-wrap">
                      <div className="faq-accordion-title">{item.question}</div>
                      <div className="faq-accordion-icon-wrapper">
                        <FaqChevronIcon />
                      </div>
                    </div>
                  </div>
                  <nav
                    ref={(el) => {
                      ansRefs.current[index] = el;
                    }}
                    className={`faq-accordion-ans-wrap w-dropdown-list${isOpen ? ' w--open' : ''}`}
                  >
                    <div className="faq-accordion-content-wrap">
                      <p className={item.answerClassName || 'faq-accordion-ans'}>{item.answer}</p>
                    </div>
                  </nav>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
