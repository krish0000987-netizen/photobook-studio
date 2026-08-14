import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../data';

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-24 sm:py-32 bg-[#171717] text-[#FAF7F0] relative overflow-hidden bg-dark-grain">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#D4BC88] mb-3">
            <span className="w-8 h-[1px] bg-[#D4BC88]" />
            <span>Common Inquiries</span>
            <span className="w-8 h-[1px] bg-[#D4BC88]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#FAF7F0] tracking-tight leading-tight">
            Frequently Asked <br />
            <span className="italic font-light text-[#E6D7B7]">Questions</span>.
          </h2>

          <p className="mt-4 font-sans text-sm text-[#B5AA98] max-w-xl mx-auto font-light leading-relaxed">
            Everything you need to know about our Jaipur photobook lab production, design timelines, paper stocks, and studio partnerships.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-sm border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#202020] border-[#B89B5E]/50 shadow-lg'
                    : 'bg-[#1A1A1A] border-[#2A2A2A] hover:border-[#3A3A3A]'
                }`}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-base sm:text-lg text-[#FAF7F0] font-medium leading-snug">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#D4BC88] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#FAF7F0]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-sm text-[#C9BFB0] font-light leading-relaxed border-t border-[#2B2B2B] pt-4 animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
