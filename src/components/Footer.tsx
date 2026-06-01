import { Sparkles, Mail, Phone, MapPin, Instagram, Heart } from 'lucide-react';
import { ViewState } from '../types';
import { STUDIO_INFO } from '../data';

interface FooterProps {
  setView: (view: ViewState) => void;
}

export default function Footer({ setView }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (view: ViewState) => {
    setView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="bg-stone-950 text-stone-300 border-t border-stone-900 pt-20 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Col 1: Studio Branding Information */}
        <div id="footer-branding" className="flex flex-col space-y-5">
          <div className="flex items-center space-x-2">
            <span className="font-serif text-xl sm:text-2xl tracking-[0.2em] text-amber-200 uppercase font-medium">
              VIVIENNE
            </span>
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          </div>
          <p className="font-sans text-[8px] tracking-[0.35em] text-stone-400 uppercase">
            LUXURY BRIDAL ARTISTRY
          </p>
          <p className="font-sans text-xs text-stone-400 leading-relaxed font-light pt-2 max-w-xs">
            Award-winning cosmetic bridal designers specializing in traditional Tamil, Kandyan Sinhalese, and European fusion wedding looks. Bringing exquisite haute-beauty files directly to discerning brides across Europe.
          </p>
          {/* Social Icons */}
          <div className="flex items-center space-x-4 pt-4">
            <a 
              id="footer-insta-btn"
              href={STUDIO_INFO.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 border border-stone-850 rounded-full bg-stone-900/60 hover:border-amber-300 hover:text-amber-100 transition-all text-stone-400"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a 
              id="footer-whatsapp-chat"
              href={STUDIO_INFO.whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="py-1.5 px-3 border border-stone-850 rounded-full bg-stone-900/60 hover:border-amber-300 hover:text-amber-100 transition-all text-xs font-sans tracking-wider uppercase text-stone-400 flex items-center space-x-1.5"
            >
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>

        {/* Col 2: Navigation Links */}
        <div id="footer-navigation" className="flex flex-col space-y-4">
          <h4 className="font-serif text-amber-200 text-xs tracking-widest uppercase font-semibold">
            Maison Navigation
          </h4>
          <div className="h-[1px] w-10 bg-amber-400/20 mb-1" />
          <div className="flex flex-col space-y-3">
            {[
              { label: 'Home Entrance', view: 'home' as ViewState },
              { label: 'The Artist (Vivienne)', view: 'about' as ViewState },
              { label: 'Featured Bridal Services', view: 'services' as ViewState },
              { label: 'Editorial Portfolio', view: 'portfolio' as ViewState },
              { label: 'Client Testimonials', view: 'testimonials' as ViewState },
              { label: 'Submit Wedding Inquiry', view: 'contact' as ViewState }
            ].map((item) => (
              <button
                key={item.view}
                onClick={() => handleNavClick(item.view)}
                className="text-left font-sans text-stone-400 hover:text-amber-200 text-xs tracking-wider transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Col 3: Timings & Operating Policy */}
        <div id="footer-hours" className="flex flex-col space-y-4">
          <h4 className="font-serif text-amber-200 text-xs tracking-widest uppercase font-semibold">
            Atelier Hours
          </h4>
          <div className="h-[1px] w-10 bg-amber-400/20 mb-1" />
          <div className="flex flex-col space-y-3 font-sans text-xs text-stone-400 font-light">
            {STUDIO_INFO.operatingHours.map((row, i) => (
              <div key={i} className="flex flex-col border-b border-stone-900/40 pb-2">
                <span className="text-stone-300 font-medium tracking-wide">{row.day}</span>
                <span className="text-stone-500 mt-0.5">{row.hours}</span>
              </div>
            ))}
            <p className="text-[10px] text-stone-500 leading-normal italic pt-1">
              *Early morning calls (as early as 04:00 AM) are supported for South Asian wedding muhurtham rituals.
            </p>
          </div>
        </div>

        {/* Col 4: Contact & Studio Info */}
        <div id="footer-contact" className="flex flex-col space-y-4">
          <h4 className="font-serif text-amber-200 text-xs tracking-widest uppercase font-semibold">
            Paris Atelier
          </h4>
          <div className="h-[1px] w-10 bg-amber-400/20 mb-1" />
          <div className="flex flex-col space-y-4.5 font-sans text-xs text-stone-450 font-light">
            
            <div className="flex items-start space-x-3 text-stone-400">
              <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <span className="leading-relaxed text-left">{STUDIO_INFO.address}</span>
            </div>

            <div className="flex items-center space-x-3 text-stone-400">
              <Phone className="w-4 h-4 text-amber-300 shrink-0" />
              <span>{STUDIO_INFO.phone}</span>
            </div>

            <div className="flex items-center space-x-3 text-stone-400">
              <Mail className="w-4 h-4 text-amber-300 shrink-0" />
              <span className="hover:text-amber-100 transition-colors">{STUDIO_INFO.email}</span>
            </div>

            <div className="bg-stone-900 p-3 rounded-lg border border-stone-850 text-[10px] text-amber-300 font-sans tracking-widest uppercase text-center mt-2">
              ✈ Available for World Travel
            </div>

          </div>
        </div>

      </div>

      {/* Under / Legal Copyright footer info */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-stone-900 flex flex-col md:flex-row items-center justify-between text-stone-500 text-xs font-sans tracking-wider font-light">
        <p className="text-center md:text-left mb-4 md:mb-0">
          &copy; {currentYear} Vivienne Luxury Artistry. All Rights Reserved. Private European Corporation.
        </p>
        <p className="flex items-center justify-center space-x-1.5 grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all">
          <span>Artistry Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          <span>for Tamil, Sinhala & South Asian Brides in Europe</span>
        </p>
      </div>
    </footer>
  );
}
