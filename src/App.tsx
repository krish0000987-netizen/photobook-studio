import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { BrandIntro } from './components/BrandIntro';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { AlbumShowcase } from './components/AlbumShowcase';
import { AlbumEstimator } from './components/AlbumEstimator';
import { WhySunrise } from './components/WhySunrise';
import { Process } from './components/Process';
import { Reviews } from './components/Reviews';
import { About } from './components/About';
import { LocationSection } from './components/LocationSection';
import { QuoteForm } from './components/QuoteForm';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export default function App() {
  const [quoteService, setQuoteService] = useState<string>('');

  const handleOpenQuote = (serviceName?: string) => {
    if (serviceName) {
      setQuoteService(serviceName);
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#171717] selection:bg-[#B89B5E] selection:text-[#FFFFFF] pb-16 sm:pb-0">
      {/* Premium Luxury Navigation */}
      <Navbar onOpenQuote={handleOpenQuote} />

      {/* Cinematic Hero */}
      <main>
        <Hero onOpenQuote={() => handleOpenQuote()} />

        {/* Real Google Rating & Lab Metrics Strip */}
        <TrustBar />

        {/* Editorial Brand Narrative */}
        <BrandIntro onOpenQuote={() => handleOpenQuote()} />

        {/* Master Lab Services */}
        <Services onOpenQuote={handleOpenQuote} />

        {/* Luxury Masonry Portfolio & Fullscreen Lightbox */}
        <Portfolio onOpenQuote={handleOpenQuote} />

        {/* Anatomy of Craftsmanship / 180° Layflat Showcase */}
        <AlbumShowcase onOpenQuote={() => handleOpenQuote()} />

        {/* Interactive Custom Album Estimator & Configurator */}
        <AlbumEstimator onSelectConfig={(config) => handleOpenQuote(config)} />

        {/* Why Sunrise Value Pillars */}
        <WhySunrise />

        {/* 5-Step Process Timeline */}
        <Process onOpenQuote={() => handleOpenQuote()} />

        {/* Google Reviews & Social Proof */}
        <Reviews />

        {/* About the Jaipur Workshop */}
        <About />

        {/* Location & Studio Visit with Google Map */}
        <LocationSection />

        {/* Conversion Quote Form */}
        <QuoteForm initialService={quoteService} />

        {/* FAQs */}
        <FaqSection />
      </main>

      {/* Luxury Footer */}
      <Footer />

      {/* Floating WhatsApp Action Hub & Mobile Sticky Bar */}
      <WhatsAppFloat onOpenQuote={() => handleOpenQuote()} />
    </div>
  );
}
