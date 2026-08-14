import React, { useState, useEffect } from 'react';
import { MessageSquare, Phone, Sparkles, X, ChevronUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface WhatsAppFloatProps {
  onOpenQuote: () => void;
}

export const WhatsAppFloat: React.FC<WhatsAppFloatProps> = ({ onOpenQuote }) => {
  const [showTooltip, setShowTooltip] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Desktop & Tablet Floating WhatsApp Widget (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex flex-col items-end gap-3">
        
        {/* Helper Tooltip Badge (Dismissible) */}
        {showTooltip && (
          <div className="bg-[#141414] text-[#FAF7F0] p-3 rounded-sm shadow-2xl border border-[#B89B5E]/50 text-xs max-w-[220px] animate-fadeIn relative">
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-1 right-1 text-[#888888] hover:text-white p-0.5"
              aria-label="Dismiss message"
            >
              <X className="w-3 h-3" />
            </button>
            <div className="flex items-center gap-1.5 text-[#D4BC88] font-semibold text-[11px] mb-1">
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
              <span>Jaipur Lab Online</span>
            </div>
            <p className="text-[11px] text-[#C5BBAA] leading-tight">
              Have photos ready? Chat directly with our album specialists.
            </p>
          </div>
        )}

        {/* Floating WhatsApp Action Button */}
        <a
          href={BUSINESS_INFO.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-[0_8px_25px_rgba(37,211,102,0.4)] hover:shadow-[0_10px_30px_rgba(37,211,102,0.5)] transition-all hover:scale-105 active:scale-95"
          id="floating-whatsapp-btn"
          title="Chat with Sunrise Photobook on WhatsApp"
        >
          <MessageSquare className="w-5 h-5 fill-white" />
          <span className="text-xs font-bold tracking-wider uppercase font-sans">
            Chat on WhatsApp
          </span>
        </a>
      </div>

      {/* Mobile Bottom Sticky Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#141414]/95 backdrop-blur-lg border-t border-[#2E2E2E] p-2.5 sm:hidden flex items-center gap-2 shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
        
        {/* Call Button */}
        <a
          href={`tel:${BUSINESS_INFO.phoneRaw}`}
          className="flex-1 py-3 px-2 rounded-xs bg-[#242424] text-white text-xs font-semibold uppercase flex items-center justify-center gap-1.5 border border-[#3A3A3A] active:bg-[#333333]"
          id="mobile-sticky-call"
        >
          <Phone className="w-3.5 h-3.5 text-[#D4BC88]" />
          <span>Call</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={BUSINESS_INFO.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 px-2 rounded-xs bg-[#25D366] text-white text-xs font-bold uppercase flex items-center justify-center gap-1.5 shadow-sm active:opacity-90"
          id="mobile-sticky-whatsapp"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>

        {/* Get a Quote Button */}
        <button
          onClick={onOpenQuote}
          className="flex-1 py-3 px-2 rounded-xs bg-gradient-to-r from-[#D4BC88] to-[#B89B5E] text-[#141414] text-xs font-bold uppercase flex items-center justify-center gap-1.5 shadow-md active:scale-95"
          id="mobile-sticky-quote"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Quote</span>
        </button>

      </div>
    </>
  );
};
