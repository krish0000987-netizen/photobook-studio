import React from 'react';
import { Phone, Mail, MapPin, Star, Heart, ArrowUp, ExternalLink, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0E0E0E] text-[#FAF7F0] pt-20 pb-12 border-t border-[#242424] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Brand Banner */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-[#222222]">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-gradient-to-br from-[#D4BC88] to-[#B89B5E] flex items-center justify-center text-[#141414] font-serif font-bold text-xl">
                S
              </div>
              <div>
                <span className="font-serif tracking-[0.22em] text-lg font-bold uppercase text-[#FAF7F0] block">
                  SUNRISE
                </span>
                <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#D4BC88]">
                  PHOTOBOOK PRODUCTION
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#A89C86] font-light leading-relaxed max-w-sm">
              Rajasthan's premier photobook production and fine-art photo printing laboratory. Handcrafting heirloom flushmount albums, genuine leather bindings, and diamond crystal acrylic covers for couples and wedding photographers.
            </p>

            {/* Google Rating */}
            <div className="inline-flex items-center gap-2 p-2.5 rounded-sm bg-[#171717] border border-[#2E2E2E] text-xs">
              <div className="flex text-[#D4BC88]">
                <Star className="w-3.5 h-3.5 fill-[#D4BC88]" />
                <Star className="w-3.5 h-3.5 fill-[#D4BC88]" />
                <Star className="w-3.5 h-3.5 fill-[#D4BC88]" />
                <Star className="w-3.5 h-3.5 fill-[#D4BC88]" />
                <Star className="w-3.5 h-3.5 fill-[#D4BC88]/60" />
              </div>
              <span className="font-semibold text-[#FAF7F0]">{BUSINESS_INFO.rating} ★ Google Rating</span>
              <span className="text-[#888888]">• {BUSINESS_INFO.reviewCount} Reviews</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-[#D4BC88] font-mono mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs text-[#C5BBAA]">
              <li>
                <a href="#portfolio" className="hover:text-[#D4BC88] transition-colors">Our Work & Portfolio</a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D4BC88] transition-colors">Photobook & Lab Services</a>
              </li>
              <li>
                <a href="#showcase" className="hover:text-[#D4BC88] transition-colors">Album Craftsmanship</a>
              </li>
              <li>
                <a href="#estimator" className="hover:text-[#D4BC88] transition-colors">Custom Album Configurator</a>
              </li>
              <li>
                <a href="#why-sunrise" className="hover:text-[#D4BC88] transition-colors">Why Choose Sunrise</a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D4BC88] transition-colors">About Our Jaipur Lab</a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#D4BC88] transition-colors">Visit Studio & Directions</a>
              </li>
            </ul>
          </div>

          {/* Direct Contact Details */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-[#D4BC88] font-mono mb-4">
              Studio & Lab Contact
            </h4>
            <div className="space-y-2.5 text-xs text-[#C5BBAA]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4BC88] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4BC88] shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-[#FAF7F0] hover:text-[#D4BC88] font-mono">
                  {BUSINESS_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href={BUSINESS_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF7F0] hover:text-[#25D366]"
                >
                  WhatsApp: +91 99826 29655
                </a>
              </div>

              <div className="pt-2 text-[11px] text-[#888888]">
                Open Monday – Saturday: 10:00 AM – 8:00 PM
              </div>
            </div>
          </div>

        </div>

        {/* Local SEO & Services Keywords Strip */}
        <div className="py-6 border-b border-[#1F1F1F] text-[11px] text-[#777777] leading-relaxed">
          <span className="text-[#999999] font-medium">Local Jaipur Search: </span>
          Photobook Production in Jaipur • Wedding Album Printing Jaipur • Photo Album Printing Jaipur • Premium Photobook Jaipur • Wedding Album Manufacturer Jaipur • Sodala Jaipur Photo Lab • Custom Photobook Jaipur • Fine-Art Photo Printing Rajasthan.
        </div>

        {/* Bottom Copyright & Quote */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#888888]">
          <p className="font-serif italic text-sm text-[#D4BC88]">
            "Crafting memories into something you can hold."
          </p>

          <p className="text-center sm:text-right">
            © {new Date().getFullYear()} Sunrise Photobook Production. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-sm bg-[#1F1F1F] hover:bg-[#B89B5E] text-[#E2D9C5] hover:text-[#141414] flex items-center justify-center transition-colors"
            title="Scroll to top"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
