import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Menu, X, ArrowRight, Star, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface NavbarProps {
  onOpenQuote: (service?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Our Work', href: '#portfolio' },
    { name: 'Services', href: '#services' },
    { name: 'Album Showcase', href: '#showcase' },
    { name: 'Configurator', href: '#estimator' },
    { name: 'Why Sunrise', href: '#why-sunrise' },
    { name: 'Process', href: '#process' },
    { name: 'About', href: '#about' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#141414]/95 backdrop-blur-md border-b border-[#B89B5E]/20 shadow-xl py-3.5'
            : 'bg-gradient-to-b from-[#141414]/80 via-[#141414]/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="group flex items-center gap-3" id="nav-brand-logo">
            <div className="w-10 h-10 rounded-sm bg-gradient-to-br from-[#B89B5E] via-[#D4BC88] to-[#9C7E41] flex items-center justify-center text-[#141414] font-serif font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
              S
            </div>
            <div className="flex flex-col">
              <span className="font-serif tracking-[0.22em] text-lg sm:text-xl font-bold uppercase text-[#FAF7F0] group-hover:text-[#D4BC88] transition-colors leading-none">
                SUNRISE
              </span>
              <span className="font-sans text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-[#B89B5E] font-medium mt-1">
                PHOTOBOOK PRODUCTION
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[13px] tracking-[0.08em] font-medium text-[#E2D9C5] hover:text-[#B89B5E] transition-colors uppercase relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#B89B5E] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center gap-2 text-xs text-[#E2D9C5] hover:text-[#B89B5E] transition-colors px-2 py-1"
              title="Call Sunrise Photobook"
              id="nav-call-btn"
            >
              <Phone className="w-3.5 h-3.5 text-[#B89B5E]" />
              <span className="font-medium tracking-wider">{BUSINESS_INFO.phone}</span>
            </a>

            <button
              onClick={() => onOpenQuote()}
              className="relative inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-widest text-[#141414] uppercase bg-gradient-to-r from-[#D4BC88] via-[#B89B5E] to-[#C4A562] rounded-sm hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_4px_14px_rgba(184,155,94,0.3)] cursor-pointer"
              id="nav-get-quote-btn"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenQuote()}
              className="sm:hidden px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#141414] uppercase bg-[#B89B5E] rounded-sm"
            >
              Quote
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#E2D9C5] hover:text-[#B89B5E] focus:outline-none"
              aria-label="Toggle menu"
              id="nav-mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#141414]/98 backdrop-blur-xl lg:hidden flex flex-col pt-24 px-6 pb-8 overflow-y-auto animate-fadeIn">
          <div className="flex items-center justify-between pb-6 border-b border-[#242424]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-sm bg-[#B89B5E] flex items-center justify-center text-[#141414] font-serif font-bold text-base">
                S
              </div>
              <span className="font-serif tracking-widest text-white text-base font-bold uppercase">
                SUNRISE PHOTOBOOK
              </span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-[#E2D9C5] hover:text-[#B89B5E]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Nav Links */}
          <div className="flex flex-col space-y-4 py-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-serif text-[#FAF7F0] hover:text-[#B89B5E] tracking-wider py-1.5 flex items-center justify-between border-b border-[#1C1C1C]"
              >
                <span>{link.name}</span>
                <ArrowRight className="w-4 h-4 text-[#B89B5E]/60" />
              </a>
            ))}
          </div>

          {/* Quick Contact Info */}
          <div className="mt-auto pt-6 border-t border-[#242424] space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#B89B5E]">
              <Star className="w-4 h-4 fill-[#B89B5E]" />
              <span className="font-medium">4.5 ★ Rated on Google (32 Reviews)</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#E2D9C5]">
              <MapPin className="w-4 h-4 text-[#B89B5E] shrink-0" />
              <span>Sodala, Jaipur, Rajasthan</span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-sm bg-[#242424] text-white text-xs font-medium border border-[#363636]"
              >
                <Phone className="w-3.5 h-3.5 text-[#B89B5E]" />
                <span>Call Now</span>
              </a>
              <a
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-sm bg-[#25D366]/20 text-[#25D366] text-xs font-medium border border-[#25D366]/40"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="w-full mt-2 py-3.5 px-4 rounded-sm bg-gradient-to-r from-[#D4BC88] to-[#B89B5E] text-[#141414] font-semibold text-xs tracking-widest uppercase text-center shadow-lg"
            >
              Request Custom Quote
            </button>
          </div>
        </div>
      )}
    </>
  );
};
