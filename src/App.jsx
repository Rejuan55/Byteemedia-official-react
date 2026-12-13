import { useState } from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustMarquee from './components/TrustMarquee';
import VSLSection from './components/VSLSection';
import ProcessSection from './components/ProcessSection';
import ServicesBento from './components/ServicesBento';
import Portfolio from './components/Portfolio';
import ThumbnailShowcase from './components/ThumbnailShowcase';
import Testimonials from './components/Testimonials';
import CaseStudies from './components/CaseStudies';
import StatsSection from './components/StatsSection';
import FAQSection from './components/FAQSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import LegalPages from './components/LegalPages';


import WhyUs from './components/WhyUs';
import Pricing from './components/Pricing'
import WhatsAppReviews from './components/WhatsAppReviews';

export default function App() {
  const [legalPage, setLegalPage] = useState(null);

  return (
    <>
      <CustomCursor />

      <Navbar />
      <Hero />
      <TrustMarquee />
      <VSLSection />
      <ProcessSection />
      <ServicesBento />
      <Portfolio />
      <ThumbnailShowcase />
      
      <WhyUs />
      <Pricing />
      <WhatsAppReviews />
      
      <Testimonials />
      <CaseStudies />
      <StatsSection />
      <FAQSection />
      <FinalCTA />
      <Footer onOpenLegal={setLegalPage} />

      <LegalPages openPage={legalPage} onClose={() => setLegalPage(null)} />
    </>
  );
}
