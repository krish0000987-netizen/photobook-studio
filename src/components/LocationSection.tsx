import React from 'react';
import { MapPin, Phone, MessageSquare, ExternalLink, Navigation, Clock, CheckCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export const LocationSection: React.FC = () => {
  return (
    <section id="location" className="py-24 sm:py-32 bg-[#141414] text-[#FAF7F0] relative overflow-hidden bg-dark-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#D4BC88] mb-3">
            <span className="w-8 h-[1px] bg-[#D4BC88]" />
            <span>Jaipur Studio & Production Lab</span>
            <span className="w-8 h-[1px] bg-[#D4BC88]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#FAF7F0] tracking-tight leading-tight">
            Visit <span className="italic font-light text-[#E6D7B7]">Sunrise</span>.
          </h2>

          <p className="mt-4 font-sans text-sm sm:text-base text-[#BDB2A0] max-w-2xl mx-auto font-light leading-relaxed">
            Experience the tactile quality of our leather bindings, velvet covers, and paper stocks in person. We welcome couples and professional photographers to our Sodala studio.
          </p>
        </div>

        {/* 2-Column Location Card + Interactive Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Details Card */}
          <div className="lg:col-span-5 bg-[#1C1C1C] border border-[#2F2F2F] rounded-sm p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div className="space-y-6">
              
              <div className="pb-4 border-b border-[#2C2C2C]">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4BC88] block mb-1">
                  Photo Lab & Production Facility
                </span>
                <h3 className="font-serif text-2xl text-[#FAF7F0] font-medium">
                  Sunrise Photobook Production
                </h3>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3 text-sm text-[#E2D9C5]">
                <MapPin className="w-5 h-5 text-[#D4BC88] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Studio Address:</p>
                  <p className="text-[#B5AA98] mt-0.5 leading-relaxed">
                    {BUSINESS_INFO.address}
                  </p>
                  <p className="text-xs text-[#D4BC88] mt-1 font-mono">Landmark: Sodala, Nandpuri Main Road</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3 text-sm text-[#E2D9C5]">
                <Phone className="w-5 h-5 text-[#D4BC88] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Direct Phone Line:</p>
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="text-base text-[#D4BC88] hover:underline font-mono tracking-wider block mt-0.5"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                  <p className="text-xs text-[#888888]">Available for appointments & queries</p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-3 text-sm text-[#E2D9C5]">
                <Clock className="w-5 h-5 text-[#D4BC88] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Studio Timings:</p>
                  <p className="text-[#B5AA98] mt-0.5 text-xs">
                    Monday – Saturday: 10:00 AM – 8:00 PM
                  </p>
                  <p className="text-[#B5AA98] text-xs">
                    Sunday: By Prior Appointment
                  </p>
                </div>
              </div>

              {/* In-Studio Samples Guarantee */}
              <div className="p-3.5 bg-[#141414] rounded-xs border border-[#2A2A2A] text-xs text-[#C5BBAA] space-y-1.5">
                <div className="flex items-center gap-2 text-[#FAF7F0] font-semibold">
                  <CheckCircle className="w-4 h-4 text-[#D4BC88]" />
                  <span>Available In Studio for Inspection:</span>
                </div>
                <p className="pl-6 text-[11px] text-[#999999]">
                  • 40+ Cover Leather & Velvet Swatches <br />
                  • 12×18 Flushmount Sample Spreads <br />
                  • Laser Engraved Wooden Heirloom Boxes
                </p>
              </div>

            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-[#2C2C2C] mt-6">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-4 text-xs font-semibold tracking-widest uppercase text-[#141414] bg-gradient-to-r from-[#D4BC88] to-[#B89B5E] hover:brightness-110 rounded-xs transition-all flex items-center justify-center gap-2 text-center shadow-md cursor-pointer"
                id="location-get-directions-btn"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="py-3.5 px-4 text-xs font-semibold tracking-widest uppercase text-[#FAF7F0] bg-[#242424] hover:bg-[#333333] border border-[#3A3A3A] rounded-xs transition-all flex items-center justify-center gap-2 text-center"
                id="location-call-btn"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4BC88]" />
                <span>Call Studio</span>
              </a>
            </div>
          </div>

          {/* Right Map Embed & Preview */}
          <div className="lg:col-span-7 bg-[#1C1C1C] border border-[#2F2F2F] rounded-sm overflow-hidden shadow-xl flex flex-col min-h-[420px]">
            <div className="relative flex-1 w-full min-h-[380px] bg-[#141414]">
              {/* Responsive Google Maps Iframe */}
              <iframe
                title="Sunrise Photobook Production Jaipur Google Map"
                src={BUSINESS_INFO.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '380px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter contrast-105"
              />
            </div>

            <div className="p-4 bg-[#171717] border-t border-[#2A2A2A] flex flex-wrap items-center justify-between gap-4 text-xs text-[#A89C86]">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D4BC88]" />
                <span>Sodala, Jaipur, Rajasthan 302006</span>
              </div>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4BC88] hover:text-white flex items-center gap-1 font-medium"
              >
                <span>Open in Google Maps App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
