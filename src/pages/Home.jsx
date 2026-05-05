import Hero from '../components/Hero';
import TickerBar from '../components/TickerBar';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import Stats from '../components/Stats';
import AppShowcase from '../components/AppShowcase';
import Pricing from '../components/Pricing';
import Testimonials from '../components/Testimonials';
import CTABanner from '../components/CTABanner';

export default function Home() {
  return (
    <>
      <Hero />
      <TickerBar />
      <Features />
      <HowItWorks />
      <Stats />
      <AppShowcase />
      <Testimonials />
      <Pricing />
      <CTABanner />
    </>
  );
}
