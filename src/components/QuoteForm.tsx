import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, MessageSquare, Sparkles, Phone, ShieldCheck, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BUSINESS_INFO } from '../data';

interface QuoteFormProps {
  initialService?: string;
}

export const QuoteForm: React.FC<QuoteFormProps> = ({ initialService }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Wedding Album',
    quantity: '1 Album (30-40 Spreads)',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({
        ...prev,
        service: initialService.includes('Photographer') ? 'Photographer Album' :
                 initialService.includes('Printing') ? 'Premium Printing' :
                 initialService.includes('Photobook') ? 'Photobook' :
                 initialService.includes('Custom') ? 'Custom Album' : 'Wedding Album',
        message: prev.message ? prev.message : `Inquiry details: ${initialService}`
      }));
    }
  }, [initialService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#B89B5E', '#D4BC88', '#FAF7F0', '#141414']
        });
      } catch (err) {
        // Safe fallback
      }
    }, 600);
  };

  const whatsappDirectMessage = `https://wa.me/919982629655?text=${encodeURIComponent(
    `Hi Sunrise Photobook Production Jaipur, I have requested a quote from your website:\n\n• Name: ${formData.name}\n• Phone: ${formData.phone}\n• Email: ${formData.email}\n• Requirement: ${formData.service}\n• Quantity/Spreads: ${formData.quantity}\n• Message: ${formData.message || 'None'}\n\nPlease share the detailed estimate and catalog.`
  )}`;

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#F8F5EE] text-[#171717] relative bg-grain border-t border-[#E6DECة]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#9C7E41] mb-3">
            <span className="w-8 h-[1px] bg-[#9C7E41]" />
            <span>Begin Your Project</span>
            <span className="w-8 h-[1px] bg-[#9C7E41]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#141414] tracking-tight leading-tight">
            Let's Create Something <br />
            <span className="italic font-light text-[#9C7E41]">Worth Keeping</span>.
          </h2>

          <p className="mt-4 font-sans text-sm sm:text-base text-[#5A5A5A] max-w-xl mx-auto font-light leading-relaxed">
            Tell us about your album, photobook or printing requirement. Our master bookmakers in Jaipur will review your specifications promptly.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-[#FFFFFF] border border-[#E8E0D2] rounded-sm p-6 sm:p-10 shadow-xl relative overflow-hidden">
          
          {submitted ? (
            <div className="py-12 px-4 text-center space-y-6 animate-fadeIn" id="quote-success-message">
              <div className="w-16 h-16 rounded-full bg-[#B89B5E]/15 border border-[#B89B5E] text-[#9C7E41] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <span className="text-xs uppercase font-mono tracking-widest text-[#9C7E41]">
                  Inquiry Received
                </span>
                <h3 className="font-serif text-2xl sm:text-4xl text-[#141414] font-medium">
                  Thank You, {formData.name || 'Valued Client'}.
                </h3>
                <p className="text-sm text-[#555555] max-w-md mx-auto leading-relaxed">
                  Your project details have been logged with our Jaipur production team. We will reach out to you at <strong className="text-[#141414]">{formData.phone}</strong> within a few hours.
                </p>
              </div>

              {/* Instant WhatsApp Handshake */}
              <div className="pt-4 max-w-md mx-auto space-y-3">
                <p className="text-xs text-[#777777]">
                  Need an immediate estimate or wish to share raw photos on WhatsApp?
                </p>
                <a
                  href={whatsappDirectMessage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-xs bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Details To WhatsApp Directly</span>
                </a>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      phone: '',
                      email: '',
                      service: 'Wedding Album',
                      quantity: '1 Album (30-40 Spreads)',
                      message: ''
                    });
                  }}
                  className="text-xs text-[#888888] hover:text-[#141414] underline pt-2"
                >
                  Submit another inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" id="quote-request-form">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#141414] mb-2" htmlFor="name">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#E2D9C5] focus:border-[#B89B5E] focus:outline-none rounded-xs transition-colors"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#141414] mb-2" htmlFor="phone">
                    Phone Number (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#E2D9C5] focus:border-[#B89B5E] focus:outline-none rounded-xs transition-colors"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#141414] mb-2" htmlFor="email">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. name@example.com"
                    className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#E2D9C5] focus:border-[#B89B5E] focus:outline-none rounded-xs transition-colors"
                  />
                </div>

                {/* Service Dropdown */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#141414] mb-2" htmlFor="service">
                    What are you looking for? *
                  </label>
                  <select
                    id="service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#E2D9C5] focus:border-[#B89B5E] focus:outline-none rounded-xs transition-colors"
                  >
                    <option value="Wedding Album">Wedding Album (Royal Flushmount / Layflat)</option>
                    <option value="Photobook">Custom Photobook (Linen / Hardbound)</option>
                    <option value="Premium Printing">Premium Photo Printing (Fine-Art / Luster)</option>
                    <option value="Photographer Album">Photographer Album (B2B Studio Partner)</option>
                    <option value="Custom Album">Luxury Album with Teakwood Box / Acrylic</option>
                    <option value="Other">Other Bespoke Requirement</option>
                  </select>
                </div>

              </div>

              {/* Quantity / Approximate Pages */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#141414] mb-2" htmlFor="quantity">
                  Approximate Quantity or Page/Spread Count
                </label>
                <input
                  type="text"
                  id="quantity"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  placeholder="e.g. 1 Main Album (40 Spreads) + 2 Parent Books"
                  className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#E2D9C5] focus:border-[#B89B5E] focus:outline-none rounded-xs transition-colors"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#141414] mb-2" htmlFor="message">
                  Project Notes or Special Finishing Requests
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your wedding date, preferred cover materials (leather, velvet, acrylic), size preferences or questions..."
                  className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#E2D9C5] focus:border-[#B89B5E] focus:outline-none rounded-xs transition-colors resize-none"
                />
              </div>

              {/* Trust Badge & Submit CTA */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#F0EAE1]">
                <div className="flex items-center gap-2 text-xs text-[#666666]">
                  <ShieldCheck className="w-4 h-4 text-[#9C7E41]" />
                  <span>Confidentiality Guaranteed • Direct Jaipur Lab Pricing</span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-9 py-4 text-xs font-semibold tracking-widest uppercase text-[#FAF7F0] bg-[#141414] hover:bg-[#252525] active:scale-[0.98] rounded-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  id="quote-submit-btn"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-[#D4BC88]" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <span>Request a Quote</span>
                      <Send className="w-3.5 h-3.5 text-[#D4BC88]" />
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};
