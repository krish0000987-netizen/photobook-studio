import React, { useState } from 'react';
import { ArrowRight, Check, Sparkles, Layers, BookOpen, Shield, ChevronRight } from 'lucide-react';
import { SERVICES } from '../data';
import { ServiceItem } from '../types';

interface ServicesProps {
  onOpenQuote: (serviceName?: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenQuote }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#141414] text-[#FAF7F0] relative overflow-hidden bg-dark-grain">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#B89B5E]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#B89B5E]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#D4BC88] mb-3">
            <span className="w-8 h-[1px] bg-[#D4BC88]" />
            <span>Master Lab Capabilities</span>
            <span className="w-8 h-[1px] bg-[#D4BC88]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#FAF7F0] tracking-tight leading-tight">
            Crafted For Life's <br />
            <span className="italic font-light text-[#E6D7B7]">Most Important Moments</span>.
          </h2>

          <p className="mt-4 font-sans text-sm sm:text-base text-[#C2B7A3] max-w-2xl mx-auto font-light leading-relaxed">
            From regal palace weddings and couture fashion portfolios to archival fine-art prints, every piece is produced with uncompromising precision in Jaipur.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              className="group relative flex flex-col bg-[#1C1C1C] border border-[#2D2D2D] hover:border-[#B89B5E]/60 rounded-sm overflow-hidden transition-all duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.5)]"
              id={`service-card-${service.id}`}
            >
              {/* Image Container with Zoom & Badge */}
              <div className="relative h-60 w-full overflow-hidden bg-[#242424]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/20 to-transparent" />
                
                {/* Badge if present */}
                {service.badge && (
                  <div className="absolute top-3 left-3 px-3 py-1 bg-[#141414]/90 backdrop-blur-md border border-[#B89B5E]/40 text-[#D4BC88] text-[10px] uppercase tracking-widest font-semibold rounded-xs">
                    {service.badge}
                  </div>
                )}

                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#D4BC88] tracking-widest uppercase">
                    0{index + 1} // {service.subtitle}
                  </span>
                </div>
              </div>

              {/* Body Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl text-[#FAF7F0] group-hover:text-[#D4BC88] transition-colors font-medium">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-[#B5AA98] leading-relaxed line-clamp-3">
                    {service.description}
                  </p>

                  {/* Feature Bullets */}
                  <ul className="mt-5 space-y-2 border-t border-[#2A2A2A] pt-4">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-xs text-[#E2D9C5]/90">
                        <Check className="w-3.5 h-3.5 text-[#D4BC88] shrink-0" />
                        <span className="line-clamp-1">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Specs Pill Summary */}
                  <div className="mt-5 p-3 rounded-xs bg-[#141414] border border-[#272727] text-[11px] space-y-1">
                    <div className="flex justify-between">
                      <span className="text-[#888888]">Materials:</span>
                      <span className="text-[#FAF7F0] font-medium truncate ml-2">{service.specs.cover}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#888888]">Standard Sizes:</span>
                      <span className="text-[#D4BC88] font-medium truncate ml-2">{service.specs.sizes}</span>
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="mt-6 pt-4 border-t border-[#2A2A2A] flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="text-xs font-semibold text-[#D4BC88] hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>View Specifications</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onOpenQuote(service.title)}
                    className="px-4 py-2 text-[11px] font-semibold tracking-wider uppercase text-[#141414] bg-gradient-to-r from-[#D4BC88] to-[#B89B5E] hover:brightness-110 rounded-xs transition-all cursor-pointer"
                  >
                    Inquire
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout Bar for Photographers & Labs */}
        <div className="mt-16 p-6 sm:p-8 rounded-sm bg-gradient-to-r from-[#1E1E1E] via-[#242424] to-[#1E1E1E] border border-[#B89B5E]/30 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-sm bg-[#B89B5E]/15 border border-[#B89B5E]/40 flex items-center justify-center shrink-0 hidden sm:flex">
              <Sparkles className="w-6 h-6 text-[#D4BC88]" />
            </div>
            <div>
              <h4 className="font-serif text-lg sm:text-xl text-[#FAF7F0]">
                Are you a Wedding Photographer or Studio in Rajasthan?
              </h4>
              <p className="text-xs sm:text-sm text-[#B5AA98] mt-1">
                Access exclusive wholesale lab pricing, free digital soft-proofing, and custom studio debossing.
              </p>
            </div>
          </div>

          <button
            onClick={() => onOpenQuote("Professional Photography Albums (B2B)")}
            className="shrink-0 px-6 py-3 text-xs font-semibold tracking-widest uppercase text-[#FAF7F0] bg-[#141414] hover:bg-[#2C2C2C] border border-[#B89B5E]/50 rounded-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>Join Photographer Network</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D4BC88]" />
          </button>
        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-[#0E0E0E]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#1C1C1C] border border-[#B89B5E]/40 max-w-2xl w-full rounded-sm overflow-hidden shadow-2xl animate-scaleUp">
            
            {/* Modal Header Image */}
            <div className="relative h-56 w-full">
              <img
                src={selectedService.image}
                alt={selectedService.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/40 to-transparent" />
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#141414]/80 text-white hover:text-[#D4BC88] flex items-center justify-center text-sm border border-[#333333] cursor-pointer"
              >
                ✕
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#D4BC88] font-mono">
                  {selectedService.subtitle}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            {/* Modal Body Specs */}
            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-sm text-[#C2B7A3] leading-relaxed">
                {selectedService.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#141414] p-4 rounded-xs border border-[#2A2A2A]">
                <div>
                  <span className="text-[11px] text-[#888888] uppercase tracking-wider block">Paper Stocks</span>
                  <span className="text-xs text-[#FAF7F0] font-medium">{selectedService.specs.paper}</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#888888] uppercase tracking-wider block">Cover Finishes</span>
                  <span className="text-xs text-[#FAF7F0] font-medium">{selectedService.specs.cover}</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#888888] uppercase tracking-wider block">Available Dimensions</span>
                  <span className="text-xs text-[#FAF7F0] font-medium">{selectedService.specs.sizes}</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#888888] uppercase tracking-wider block">Production Time</span>
                  <span className="text-xs text-[#D4BC88] font-medium">{selectedService.specs.delivery}</span>
                </div>
              </div>

              <div>
                <h5 className="text-xs font-semibold text-[#D4BC88] uppercase tracking-wider mb-2.5">
                  Production Highlights & Inclusions
                </h5>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedService.features.map((f, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-[#FAF7F0]">
                      <Check className="w-3.5 h-3.5 text-[#D4BC88] shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#2A2A2A]">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-2.5 text-xs text-[#A89C86] hover:text-white uppercase tracking-wider"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const title = selectedService.title;
                    setSelectedService(null);
                    onOpenQuote(title);
                  }}
                  className="px-6 py-2.5 text-xs font-semibold tracking-widest uppercase text-[#141414] bg-gradient-to-r from-[#D4BC88] to-[#B89B5E] hover:brightness-110 rounded-xs transition-all shadow-md cursor-pointer"
                >
                  Request Quote for This
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
