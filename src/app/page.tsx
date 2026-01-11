import { Navbar, Footer } from '@/components/layout';
import {
  HeroSection,
  FeaturesSection,
  StatsSection,
  PricingSection,
  TestimonialsSection,
  CTASection,
} from '@/components/marketing';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <PricingSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
