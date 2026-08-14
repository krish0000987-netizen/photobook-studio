import React from 'react';
import { ArrowRight, Star, MessageSquare, ChevronDown, Award, Sparkles, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface HeroProps {
  onOpenQuote: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote }) => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center bg-[#0E0E0E] text-[#FAF7F0] overflow-hidden pt-20 pb-12">
      {/* Background Image Container with Cinematic Overlay & Ken Burns Zoom */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center scale-105 animate-[pulse_14s_ease-in-out_infinite_alternate] transition-transform duration-1000"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=2000&q=90')`,
            filter: 'brightness(0.38) contrast(1.15) saturate(1.1)'
          }}
        />
        {/* Soft Radial Vignette & Editorial Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/50 to-[#0E0E0E]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0E0E0E]/40 to-[#0E0E0E]/90" />
        <div className="absolute inset-0 bg-dark-grain pointer-events-none opacity-30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 flex flex-col items-center text-center">
        
        {/* Top Badges & Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6 animate-fadeIn">
          {/* Location Badge */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1C1C1C]/90 border border-[#B89B5E]/30 text-[#FAF7F0] text-xs tracking-wider uppercase backdrop-blur-md">
            <MapPin className="w-3.5 h-3.5 text-[#B89B5E]" />
            <span className="font-medium text-[#E6D7B7]">Jaipur • Rajasthan</span>
          </div>

          {/* Google Review Badge */}
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B89B5E]/15 border border-[#B89B5E]/40 text-[#FAF7F0] text-xs backdrop-blur-md hover:bg-[#B89B5E]/25 transition-all group"
            id="hero-google-rating-badge"
          >
            <div className="flex items-center text-[#D4BC88]">
              <Star className="w-3.5 h-3.5 fill-[#D4BC88]" />
              <Star className="w-3.5 h-3.5 fill-[#D4BC88]" />
              <Star className="w-3.5 h-3.5 fill-[#D4BC88]" />
              <Star className="w-3.5 h-3.5 fill-[#D4BC88]" />
              <Star className="w-3.5 h-3.5 fill-[#D4BC88]/60" />
            </div>
            <span className="font-semibold text-[#FAF7F0] group-hover:text-[#D4BC88] transition-colors">
              {BUSINESS_INFO.rating} ★ Google Rating
            </span>
            <span className="text-[#E2D9C5]/70 text-[11px]">• {BUSINESS_INFO.reviewCount} Reviews</span>
          </a>
        </div>

        {/* Cinematic Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-[#FAF7F0] max-w-5xl leading-[1.1] mb-6">
          Your Memories Deserve <br className="hidden sm:inline" />
          <span className="italic font-normal text-[#E6D7B7] relative inline-block">
            More Than a Photograph
            <span className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#B89B5E] to-transparent opacity-80" />
          </span>.
        </h1>

        {/* Supporting Editorial Subheading */}
        <p className="font-sans text-base sm:text-lg md:text-xl text-[#E2D9C5]/90 max-w-2xl font-light leading-relaxed mb-10">
          Beautifully crafted photobooks and premium albums designed to turn your most meaningful moments into something you can hold, revisit and cherish.
        </p>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md sm:max-w-none mb-14">
          <a
            href="#portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#FAF7F0] uppercase bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-[#B89B5E]/40 hover:border-[#B89B5E] rounded-sm transition-all shadow-md group cursor-pointer"
            id="hero-explore-work-btn"
          >
            <span>Explore Our Work</span>
            <ArrowRight className="w-4 h-4 ml-2 text-[#B89B5E] group-hover:translate-x-1 transition-transform" />
          </a>

          <button
            onClick={onOpenQuote}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#141414] uppercase bg-gradient-to-r from-[#D4BC88] via-[#B89B5E] to-[#C4A562] hover:brightness-110 active:scale-[0.98] rounded-sm transition-all shadow-[0_6px_20px_rgba(184,155,94,0.35)] cursor-pointer font-sans"
            id="hero-get-quote-btn"
          >
            <span>Get a Quote</span>
            <Sparkles className="w-4 h-4 ml-2 text-[#141414]" />
          </button>

          <a
            href={BUSINESS_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-4 text-xs sm:text-sm font-semibold tracking-wider text-[#FAF7F0] bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/50 rounded-sm transition-all group"
            id="hero-whatsapp-btn"
          >
            <MessageSquare className="w-4 h-4 mr-2 text-[#25D366]" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* 3 Floating Feature Callouts for Instant Luxury Proof */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 max-w-4xl w-full pt-4 border-t border-[#242424]/80 text-left">
          <div className="flex items-center gap-3 p-3 rounded-sm bg-[#171717]/60 border border-[#2A2A2A] backdrop-blur-sm">
            <div className="w-8 h-8 rounded-full bg-[#B89B5E]/15 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 text-[#D4BC88]" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#FAF7F0] font-serif tracking-wide">100% Layflat Binding</p>
              <p className="text-[11px] text-[#A69B88]">Zero image loss panoramic spreads</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-sm bg-[#171717]/60 border border-[#2A2A2A] backdrop-blur-sm">
            <div className="w-8 h-8 rounded-full bg-[#B89B5E]/15 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-[#D4BC88]" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#FAF7F0] font-serif tracking-wide">12-Color HD Pigment</p>
              <p className="text-[11px] text-[#A69B88]">100+ year archival museum prints</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-sm bg-[#171717]/60 border border-[#2A2A2A] backdrop-blur-sm">
            <div className="w-8 h-8 rounded-full bg-[#B89B5E]/15 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-[#D4BC88]" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#FAF7F0] font-serif tracking-wide">Master Jaipur Lab</p>
              <p className="text-[11px] text-[#A69B88]">Handcrafted in Sodala, Jaipur</p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#trust-strip"
          className="mt-12 text-[#E2D9C5]/50 hover:text-[#B89B5E] transition-colors flex flex-col items-center gap-1.5 animate-bounce"
          aria-label="Scroll to content"
        >
          <span className="text-[10px] tracking-[0.25em] uppercase font-mono">Scroll</span>
          <ChevronDown className="w-4 h-4 text-[#B89B5E]" />
        </a>
      </div>
    </section>
  );
};
