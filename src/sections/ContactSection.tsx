import React, { useState, useEffect } from 'react';
import { InquiryFormData } from '../types';
import { STUDIO_INFO, FAQS } from '../data';
import { Mail, Phone, MapPin, CheckCircle, Clock, Calendar, Users, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    email: '',
    phone: '',
    eventType: 'Tamil Traditional Wedding',
    eventDate: '2026-06-20',
    location: '',
    message: '',
    guestCount: '1 (Bride only)',
    sareeDrapingNeeded: true,
    hairStylingNeeded: true,
  });

  const [activeFaqId, setActiveFaqId] = useState<string | null>("faq-1");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<InquiryFormData>>({});

  useEffect(() => {
    // Check if the user pre-selected a service from the Services Menu
    const preselected = sessionStorage.getItem('preselectedService');
    if (preselected) {
      setFormData(prev => ({
        ...prev,
        eventType: preselected,
        message: `Hi Vivienne, I am interested in booking the "${preselected}" package for my upcoming wedding. `
      }));
      // Clean up storage so it doesn't persist forever
      sessionStorage.removeItem('preselectedService');
    }
  }, []);

  const eventTypes = [
    "Tamil Traditional Wedding (Muhurtham)",
    "Kandyan Traditional Sinhalese Wedding",
    "Traditional Hindu/Christian Wedding Drapes",
    "Evening Reception & Modern Glam Look",
    "Engagement Rituals & Pre-shoot Makeup",
    "High-Fashion Editorial / Jewellery Campaign",
    "Custom Combination Package"
  ];

  const guestCounts = [
    "1 (Bride Only)",
    "2 (Bride & Mother)",
    "3 (Bride & Maid of Honor)",
    "4 to 6 (Bridal Party Group)",
    "7+ Large Group Ceremony Bundle"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof InquiryFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCheckboxChange = (name: 'sareeDrapingNeeded' | 'hairStylingNeeded') => {
    setFormData(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const validateForm = () => {
    const newErrors: Partial<InquiryFormData> = {};
    if (!formData.name.trim()) newErrors.name = "Enter your full name";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Enter a valid email address";
    if (!formData.phone.trim()) newErrors.phone = "Enter your mobile phone number";
    if (!formData.location.trim()) newErrors.location = "Enter your wedding venue/city";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }
  };

  return (
    <div id="contact-page" className="bg-stone-950 pb-24 text-stone-300">
      
      {/* Header */}
      <section className="relative py-24 bg-stone-900 border-b border-stone-800 flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/5 via-stone-950/80 to-stone-950/95" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="font-sans text-[10px] tracking-[0.25em] text-amber-300 uppercase font-bold mb-4 block">
            SECURE YOUR DATE
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-wide mb-6">
            Maison Inquiry & <span className="text-amber-100 italic">Booking</span> Portal
          </h1>
          <div className="h-[1px] w-24 bg-amber-400/40 mx-auto mb-6" />
          <p className="font-sans text-xs sm:text-sm text-stone-400 tracking-wider uppercase max-w-2xl mx-auto leading-relaxed font-light">
            Fully backend-friendly frontend portal. Secure your custom quotation today.
          </p>
        </div>
      </section>

      {/* Main Form & Contact Info layout split */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Side: Contact Cards & Coordinates */}
        <div className="lg:col-span-5 flex flex-col space-y-8">
          <div>
            <span className="font-sans text-[9px] tracking-[0.25em] text-amber-300 uppercase font-semibold block mb-3">
              OUTPOST
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-white font-light tracking-wide mb-5">
              The Luxury Paris Atelier
            </h2>
            <p className="font-sans text-stone-400 text-xs tracking-wide leading-relaxed font-light mb-8">
              Inquiries are processed within 24 business hours. If your wedding is happening within the next 48 hours, please reach out via our direct priority WhatsApp line.
            </p>
          </div>

          {/* Location details */}
          <div className="bg-stone-900 p-6 rounded-2xl border border-stone-850 space-y-6">
            <div className="flex items-start space-x-4">
              <MapPin className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
              <div>
                <span className="font-serif text-xs font-semibold text-white tracking-wide block">Physical Studio Address</span>
                <span className="font-sans text-xs text-stone-400 leading-normal block mt-1">{STUDIO_INFO.address}</span>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Phone className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
              <div>
                <span className="font-serif text-xs font-semibold text-white tracking-wide block">Priority Booking Hotlines</span>
                <span className="font-sans text-xs text-stone-400 block mt-1">{STUDIO_INFO.phone} (International)</span>
                <span className="font-sans text-[10px] text-stone-500 block mt-0.5">Mon - Sat, 08:00 AM - 08:00 PM CET</span>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Mail className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
              <div>
                <span className="font-serif text-xs font-semibold text-white tracking-wide block">Digital Inbox bookings</span>
                <a 
                  href={`mailto:${STUDIO_INFO.email}`} 
                  className="font-sans text-xs text-stone-400 hover:text-amber-100 transition-colors block mt-1"
                >
                  {STUDIO_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Direct WhatsApp Call banner */}
          <div className="bg-[#128C7E]/10 p-6 rounded-2xl border border-[#128C7E]/25 text-center flex flex-col items-center">
            <span className="font-sans text-[8px] tracking-[0.25em] text-[#25D366] uppercase font-bold mb-1">
              FAST TRACK CHANNEL
            </span>
            <span className="font-serif text-sm font-light text-stone-200">Have an Auspicious Inquiry?</span>
            <p className="font-sans text-[11px] text-stone-550 leading-normal mt-1.5 mb-5 font-light">
              Submit your wedding details with a direct tap. Start a live WhatsApp stream with our reservations director immediately.
            </p>
            <a 
              href={STUDIO_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#128C7E] text-stone-950 hover:text-white font-sans text-xs tracking-widest uppercase font-bold py-3.5 px-8 rounded-xl transition-all block w-full"
            >
              Direct WhatsApp chat
            </a>
          </div>

          {/* Interactive Map placeholder */}
          <div className="rounded-2xl overflow-hidden border border-stone-850 h-48 relative shadow-inner">
            <div className="absolute inset-0 bg-stone-900 flex flex-col items-center justify-center p-6 text-center">
              <MapPin className="w-6 h-6 text-amber-300 mb-2 animate-bounce" />
              <span className="font-serif text-xs text-stone-100">Interactive Map Placement</span>
              <p className="font-sans text-[10px] text-stone-500 mt-1 font-light leading-relaxed">
                42 Rue du Faubourg Saint-Honoré, Paris (CMS API dynamic loader ready)
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: High End Form & Success state */}
        <div className="lg:col-span-7 bg-stone-901 p-6 sm:p-10 border border-stone-850 rounded-3xl shadow-xl relative">
          
          {isSubmitted ? (
            /* Submission Success Receipt */
            <div id="receipt-modal" className="text-center py-10 animate-fade-in flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-amber-400/10 text-amber-300 flex items-center justify-center mb-6">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-light tracking-wide mb-3">
                Inquiry Received, Sovereignty awaits.
              </h3>
              <p className="font-sans text-stone-400 text-xs tracking-wide leading-relaxed max-w-md mx-auto mb-10 font-light">
                Assures your date registry is temporarily cached. Vivienne Jayasinghe&apos;s team is preparing your custom quotation files. We sent a preliminary notification receipt to <strong className="text-stone-300 font-medium">{formData.email}</strong>.
              </p>

              {/* Form Submission parameters summary */}
              <div className="w-full bg-stone-900 border border-stone-850 p-6 rounded-2xl text-left text-xs font-sans space-y-4 max-w-lg">
                <p className="text-[9px] tracking-widest uppercase text-amber-300 font-semibold border-b border-stone-800 pb-2">
                  REGISTERED PARAMS
                </p>
                <div className="grid grid-cols-2 gap-4 text-stone-400 font-light">
                  <div>
                    <span className="text-stone-500 block text-[9px] tracking-wider uppercase">Bride Name</span>
                    <span className="text-stone-200 mt-0.5 block">{formData.name}</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block text-[9px] tracking-wider uppercase">Contact Phone</span>
                    <span className="text-stone-200 mt-0.5 block">{formData.phone}</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block text-[9px] tracking-wider uppercase">Ceremony Type</span>
                    <span className="text-amber-200 mt-0.5 block font-medium">{formData.eventType}</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block text-[9px] tracking-wider uppercase font-medium">Auspicious Date</span>
                    <span className="text-stone-200 mt-0.5 block">⚡ {formData.eventDate}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-stone-500 block text-[9px] tracking-wider uppercase">Venue / Location</span>
                    <span className="text-stone-200 mt-0.5 block">📍 {formData.location}</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block text-[9px] tracking-wider uppercase">Saree Draping</span>
                    <span className="text-stone-200 mt-0.5 block">{formData.sareeDrapingNeeded ? "Yes - Specialist pleat" : "No"}</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block text-[9px] tracking-wider uppercase">Luxury Updo Stylist</span>
                    <span className="text-stone-200 mt-0.5 block">{formData.hairStylingNeeded ? "Yes - Jasmine Jadai design" : "No"}</span>
                  </div>
                </div>
              </div>

              <button
                id="reset-form-btn"
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    eventType: 'Tamil Traditional Wedding',
                    eventDate: '2026-06-20',
                    location: '',
                    message: '',
                    guestCount: '1 (Bride only)',
                    sareeDrapingNeeded: true,
                    hairStylingNeeded: true,
                  });
                }}
                className="mt-10 px-8 py-3.5 border border-stone-800 hover:border-amber-300 text-stone-400 hover:text-amber-200 rounded-xl transition-all font-sans text-[10px] tracking-widest uppercase cursor-pointer"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            /* Premium Formulation Form screen */
            <form id="bridal-concierge-form" onSubmit={handleSubmit} className="space-y-6">
              
              <div className="border-b border-stone-850 pb-5 mb-4 text-left">
                <span className="font-serif text-lg text-white font-light tracking-wide block">Bridal Concierge Questionnaire</span>
                <span className="font-sans text-[10px] text-stone-500 leading-normal block mt-1">
                  Complete these fields to establish your European destination quotation.
                </span>
              </div>

              {/* Row 1: Bride Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col text-left">
                  <label htmlFor="name-input" className="font-serif text-xs text-stone-200 tracking-wide mb-2">
                    Bride&apos;s Full Name *
                  </label>
                  <input 
                    type="text" 
                    id="name-input"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Priyanthi Arulrajah" 
                    className={`bg-stone-950 border rounded-xl py-3.5 px-4 font-sans text-xs tracking-wide text-stone-250 focus:outline-none focus:border-amber-300 transition-colors ${
                      errors.name ? 'border-red-500/50' : 'border-stone-850'
                    }`}
                  />
                  {errors.name && <span className="text-red-500 text-[10px] mt-1">{errors.name}</span>}
                </div>

                <div className="flex flex-col text-left">
                  <label htmlFor="email-input" className="font-serif text-xs text-stone-200 tracking-wide mb-2">
                    Email Address *
                  </label>
                  <input 
                    type="email" 
                    id="email-input"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="e.g. bride@gmail.com" 
                    className={`bg-stone-950 border rounded-xl py-3.5 px-4 font-sans text-xs tracking-wide text-stone-250 focus:outline-none focus:border-amber-300 transition-colors ${
                      errors.email ? 'border-red-500/50' : 'border-stone-850'
                    }`}
                  />
                  {errors.email && <span className="text-red-500 text-[10px] mt-1">{errors.email}</span>}
                </div>
              </div>

              {/* Row 2: Phone */}
              <div className="flex flex-col text-left">
                <label htmlFor="phone-input" className="font-serif text-xs text-stone-200 tracking-wide mb-2">
                  Mobile Number (With international WhatsApp code) *
                </label>
                <input 
                  type="tel" 
                  id="phone-input"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="e.g. +33 6 12 34 56 78" 
                  className={`bg-stone-950 border rounded-xl py-3.5 px-4 font-sans text-xs tracking-wide text-stone-250 focus:outline-none focus:border-amber-300 transition-colors ${
                    errors.phone ? 'border-red-500/50' : 'border-stone-850'
                  }`}
                />
                {errors.phone && <span className="text-red-500 text-[10px] mt-1">{errors.phone}</span>}
              </div>

              {/* Row 3: Selector Event Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col text-left">
                  <label htmlFor="eventType-selector" className="font-serif text-xs text-stone-200 tracking-wide mb-2">
                    Ceremony & Styling Focus
                  </label>
                  <select 
                    id="eventType-selector"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleInputChange}
                    className="bg-stone-950 border border-stone-850 rounded-xl py-3.5 px-4 font-sans text-xs tracking-wide text-stone-300 focus:outline-none focus:border-amber-300 transition-colors cursor-pointer"
                  >
                    {eventTypes.map((type, i) => (
                      <option key={i} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                {/* Date Picker UI */}
                <div className="flex flex-col text-left">
                  <label htmlFor="eventDate-picker" className="font-serif text-xs text-stone-200 tracking-wide mb-2">
                    Auspicious Event Date *
                  </label>
                  <input 
                    type="date" 
                    id="eventDate-picker"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleInputChange}
                    className="bg-stone-950 border border-stone-850 rounded-xl py-3.5 px-4 font-sans text-xs tracking-wide text-stone-300 focus:outline-none focus:border-amber-300 transition-colors cursor-pointer"
                  />
                </div>
              </div>

              {/* Row 4: Location & Venue */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col text-left">
                  <label htmlFor="location-input" className="font-serif text-xs text-stone-200 tracking-wide mb-2">
                    Venue Location & City *
                  </label>
                  <input 
                    type="text" 
                    id="location-input"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g. Château de Chantilly, France" 
                    className={`bg-stone-950 border rounded-xl py-3.5 px-4 font-sans text-xs tracking-wide text-stone-250 focus:outline-none focus:border-amber-300 transition-colors ${
                      errors.location ? 'border-red-500/50' : 'border-stone-850'
                    }`}
                  />
                  {errors.location && <span className="text-red-500 text-[10px] mt-1">{errors.location}</span>}
                </div>

                <div className="flex flex-col text-left">
                  <label htmlFor="guestCount-selector" className="font-serif text-xs text-stone-200 tracking-wide mb-2">
                    Guests requiring styling/makeup
                  </label>
                  <select 
                    id="guestCount-selector"
                    name="guestCount"
                    value={formData.guestCount}
                    onChange={handleInputChange}
                    className="bg-stone-950 border border-stone-850 rounded-xl py-3.5 px-4 font-sans text-xs tracking-wide text-stone-300 focus:outline-none focus:border-amber-300 transition-colors cursor-pointer"
                  >
                    {guestCounts.map((count, i) => (
                      <option key={i} value={count}>{count}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Checkboxes: Traditional specialist support */}
              <div className="bg-stone-950 p-5 rounded-2xl border border-stone-850 text-left space-y-4">
                <p className="font-sans text-[9px] tracking-widest text-amber-300 uppercase font-semibold">
                  Heritage Specialist Support Checklist
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex items-center space-x-3 cursor-pointer select-none">
                    <input 
                      type="checkbox"
                      checked={formData.sareeDrapingNeeded}
                      onChange={() => handleCheckboxChange('sareeDrapingNeeded')}
                      className="w-4.5 h-4.5 accent-amber-300 rounded border-stone-800"
                    />
                    <span className="font-sans text-xs text-stone-300 font-light">Traditional Silk Saree Draping required</span>
                  </label>

                  <label className="flex items-center space-x-3 cursor-pointer select-none">
                    <input 
                      type="checkbox"
                      checked={formData.hairStylingNeeded}
                      onChange={() => handleCheckboxChange('hairStylingNeeded')}
                      className="w-4.5 h-4.5 accent-amber-300 rounded border-stone-800"
                    />
                    <span className="font-sans text-xs text-stone-300 font-light">Bridal Hair Accessories & Jasmine setup</span>
                  </label>
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col text-left">
                <label htmlFor="message-textarea" className="font-serif text-xs text-stone-200 tracking-wide mb-2">
                  Tell Vivienne about your dream bride look
                </label>
                <textarea 
                  id="message-textarea"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Provide details about your auspicious times, dress colors, or wedding theme ideas..."
                  className="bg-stone-950 border border-stone-850 rounded-xl py-3.5 px-4 font-sans text-xs tracking-wide text-stone-250 focus:outline-none focus:border-amber-300 transition-colors resize-none"
                />
              </div>

              <div className="pt-4 text-left">
                <button
                  type="submit"
                  className="w-full text-center bg-gradient-to-r from-amber-200 to-amber-300 text-stone-950 font-sans text-xs tracking-[0.2em] uppercase font-bold py-4.5 rounded-xl transition-all hover:scale-[1.01] cursor-pointer"
                >
                  Submit Registry Reservation
                </button>
              </div>

            </form>
          )}

        </div>

      </section>

      {/* Accordion FAQ Area */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-stone-900 mt-12">
        <div className="text-center mb-16">
          <span className="font-sans text-[9px] tracking-[0.25em] text-amber-300 uppercase font-bold mb-3 block">
            KNOWLEDGE BASE
          </span>
          <h2 className="font-serif text-3xl text-white font-light tracking-wide">
            Frequently Answered <span className="text-amber-100 italic">Questions</span>
          </h2>
        </div>

        <div id="faq-accordions" className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = activeFaqId === faq.id;
            return (
              <div 
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className="bg-stone-900 border border-stone-850 rounded-2xl overflow-hidden transition-all duration-300 text-left"
              >
                <button
                  onClick={() => setActiveFaqId(isOpen ? null : faq.id)}
                  className="w-full p-6 flex items-center justify-between text-stone-250 hover:text-white transition-colors cursor-pointer"
                >
                  <span className="font-serif text-sm sm:text-base font-light tracking-wide">{faq.question}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-amber-300" /> : <ChevronDown className="w-4 h-4 text-stone-500" />}
                </button>
                
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 border-t border-stone-850/40 text-stone-400 font-sans text-xs leading-relaxed font-light animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
