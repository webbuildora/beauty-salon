import { useState } from 'react';
import { Menu, X, Sparkles, PhoneCall } from 'lucide-react';
import { ViewState } from '../types';
import { STUDIO_INFO } from '../data';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

export default function Navbar({ currentView, setView }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', view: 'home' as ViewState },
    { label: 'The Artist', view: 'about' as ViewState },
    { label: 'Services', view: 'services' as ViewState },
    { label: 'Portfolio', view: 'portfolio' as ViewState },
    { label: 'Testimonials', view: 'testimonials' as ViewState },
    { label: 'Inquire', view: 'contact' as ViewState },
  ];

  const handleNavClick = (view: ViewState) => {
    setView(view);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header 
      id="header-nav" 
      className="sticky top-0 z-50 w-full backdrop-blur-md bg-stone-900/85 border-b border-stone-800/60 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          
          {/* Brand Logo & Signature */}
          <div 
            id="nav-logo"
            className="flex flex-col cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="flex items-center space-x-2">
              <span className="font-serif text-xl sm:text-2xl tracking-[0.2em] text-amber-200 group-hover:text-amber-100 transition-colors uppercase font-medium">
                VIVIENNE
              </span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            </div>
            <span className="font-sans text-[8px] sm:text-[9px] tracking-[0.35em] text-stone-400 uppercase">
              LUXURY BRIDAL ARTISTRY
            </span>
          </div>

          {/* Desktop Navigation Link Items */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-10">
            {navItems.map((item) => {
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.view}
                  id={`nav-item-${item.view}`}
                  onClick={() => handleNavClick(item.view)}
                  className={`relative py-2 font-sans text-xs tracking-widest uppercase transition-all duration-300 hover:text-amber-200 cursor-pointer ${
                    isActive ? 'text-amber-300 font-medium' : 'text-stone-300'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-amber-400 bg-gradient-to-r from-amber-400/20 via-amber-400 to-amber-400/20" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Call-to-action button */}
          <div className="hidden lg:flex items-center">
            <button
              id="nav-cta-btn"
              onClick={() => handleNavClick('contact')}
              className="flex items-center space-x-2 border border-amber-300/40 hover:border-amber-300 bg-gradient-to-r from-amber-500/10 to-amber-500/0 hover:from-amber-400/25 hover:to-amber-400/10 text-amber-200 px-5 py-2.5 rounded-full font-sans text-xs tracking-widest uppercase transition-all duration-300 shadow-md shadow-amber-950/20 cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile hamburger menu controls */}
          <div className="flex lg:hidden items-center space-x-3">
            <button
              id="mobile-phone-cta"
              onClick={() => handleNavClick('contact')}
              className="p-2 border border-stone-800 rounded-full bg-stone-900/90 text-amber-200 hover:text-amber-100 transition-colors cursor-pointer"
              title="Inquire"
            >
              <PhoneCall className="w-4 h-4" />
            </button>
            <button
              id="mobile-toggle-btn"
              className="p-2 border border-stone-800 rounded-full bg-stone-900/90 text-stone-300 hover:text-white transition-all cursor-pointer"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5 text-amber-200" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Overlay / Bottom Drawer */}
      <div 
        id="mobile-drawer"
        className={`lg:hidden fixed inset-x-0 top-20 bg-stone-950/98 backdrop-blur-xl border-b border-amber-500/10 transition-all duration-300 overflow-hidden z-40 transform shadow-2xl p-6 ${
          isOpen ? 'max-h-[calc(100vh-5rem)] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col space-y-5 pb-6">
          <p className="font-sans text-[9px] tracking-widest text-stone-500 uppercase border-b border-stone-900 pb-2">
            Maison Navigation
          </p>
          {navItems.map((item) => {
            const isActive = currentView === item.view;
            return (
              <button
                key={item.view}
                id={`mobile-nav-${item.view}`}
                onClick={() => handleNavClick(item.view)}
                className={`py-3 text-left font-sans text-sm tracking-widest uppercase border-b border-stone-900/30 transition-all ${
                  isActive ? 'text-amber-300 font-medium pl-2' : 'text-stone-300 hover:text-amber-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          
          <div className="pt-6 flex flex-col space-y-4">
            <button
              id="drawer-booking-btn"
              onClick={() => handleNavClick('contact')}
              className="w-full text-center bg-gradient-to-r from-amber-200 to-amber-300 text-stone-950 font-sans text-xs tracking-widest uppercase font-semibold py-4 rounded-xl shadow-lg hover:from-amber-300 hover:to-amber-400 transition-all pointer-events-auto cursor-pointer"
            >
              Book Fine Artistry Consultation
            </button>
            <a
              id="drawer-whatsapp-btn"
              href={STUDIO_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center border border-stone-800 text-stone-300 hover:text-white font-sans text-xs tracking-widest uppercase py-3.5 rounded-xl transition-all block"
            >
              Direct WhatsApp Inquiry
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
