import React from 'react';
import { MessageSquare, UploadCloud, Layout, Printer, Gift, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data';

interface ProcessProps {
  onOpenQuote: () => void;
}

export const Process: React.FC<ProcessProps> = ({ onOpenQuote }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquare':
        return <MessageSquare className="w-5 h-5 text-[#B89B5E]" />;
      case 'UploadCloud':
        return <UploadCloud className="w-5 h-5 text-[#B89B5E]" />;
      case 'Layout':
        return <Layout className="w-5 h-5 text-[#B89B5E]" />;
      case 'Printer':
        return <Printer className="w-5 h-5 text-[#B89B5E]" />;
      case 'Gift':
        return <Gift className="w-5 h-5 text-[#B89B5E]" />;
      default:
        return <MessageSquare className="w-5 h-5 text-[#B89B5E]" />;
    }
  };

  return (
    <section id="process" className="py-24 sm:py-32 bg-[#F8F5EE] text-[#171717] relative bg-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#9C7E41] mb-3">
            <span className="w-8 h-[1px] bg-[#9C7E41]" />
            <span>The Journey</span>
            <span className="w-8 h-[1px] bg-[#9C7E41]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#141414] tracking-tight leading-tight">
            From Photograph To <br />
            <span className="italic font-light text-[#9C7E41]">Heirloom</span>.
          </h2>

          <p className="mt-4 font-sans text-sm sm:text-base text-[#5A5A5A] max-w-2xl mx-auto font-light leading-relaxed">
            Our seamless 5-stage production process ensures that every photo spread is designed, color-corrected, and hand-bound to perfection.
          </p>
        </div>

        {/* 5 Steps Horizontal / Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.number}
              className="bg-[#FFFFFF] p-6 rounded-sm border border-[#E8E0D2] shadow-sm hover:shadow-md hover:border-[#B89B5E]/60 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-serif text-3xl font-light text-[#B89B5E] tracking-tighter">
                    {step.number}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-[#FAF6ED] flex items-center justify-center border border-[#E6D7B7]">
                    {getIcon(step.iconName)}
                  </div>
                </div>

                <h3 className="font-serif text-lg font-semibold text-[#141414] mb-1 group-hover:text-[#9C7E41] transition-colors">
                  {step.title}
                </h3>

                <p className="text-xs text-[#9C7E41] font-medium mb-3">
                  {step.shortDesc}
                </p>

                <p className="text-xs text-[#666666] leading-relaxed">
                  {step.details}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F0EAE1] flex items-center justify-between text-[11px] font-mono text-[#888888]">
                <span>Timeline</span>
                <span className="text-[#141414] font-semibold">{step.timeframe}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Process CTA */}
        <div className="mt-16 text-center">
          <button
            onClick={onOpenQuote}
            className="inline-flex items-center gap-2 px-8 py-4 text-xs font-semibold tracking-widest uppercase text-[#FAF7F0] bg-[#141414] hover:bg-[#252525] rounded-sm transition-all shadow-md cursor-pointer"
          >
            <span>Start Step 01 — Share Your Vision</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D4BC88]" />
          </button>
        </div>

      </div>
    </section>
  );
};
