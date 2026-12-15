import { CtaSection } from '../components/common/CtaSection';
import { FaqSection } from '../components/common/FaqSection';
import { CompanyMarqueeSection } from '../components/home/CompanyMarqueeSection';
import { CoreValuesSection } from '../components/home/CoreValuesSection';
import { DesignStoriesSection } from '../components/home/DesignStoriesSection';
import { FeaturedProjectsSection } from '../components/home/FeaturedProjectsSection';
import { HeroSection } from '../components/home/HeroSection';
import { HomeBlogSection } from '../components/home/HomeBlogSection';
import { PortfolioShowcaseSection } from '../components/home/PortfolioShowcaseSection';
import { PricingSection } from '../components/home/PricingSection';
import { ServicesShowcaseSection } from '../components/home/ServicesShowcaseSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { useDocumentBody } from '../hooks/useDocumentBody';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { HOME_FAQ_ITEMS } from '../data/faqData';

export function HomePage() {
  useDocumentBody({
    title: 'Decor Vista \u2014 Interior Design & Home Styling',
    description:
      'Decor Vista provides modern luxury interior design and bespoke home styling solutions with timeless aesthetics and impeccable craftsmanship.',
    bodyClassName: '',
  });
  useScrollReveal();

  return (
    <>
      <HeroSection />
      <CompanyMarqueeSection />
      <DesignStoriesSection />
      <FeaturedProjectsSection />
      <PortfolioShowcaseSection />
      <CoreValuesSection />
      <ServicesShowcaseSection />
      <PricingSection />
      <TestimonialsSection />
      <HomeBlogSection />
      <FaqSection items={HOME_FAQ_ITEMS} />
      <CtaSection variant="default" />
    </>
  );
}
