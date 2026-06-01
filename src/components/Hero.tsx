import { Sparkles, ArrowRight, Award, Users } from 'lucide-react';
import { ViewState } from '../types';
import { STUDIO_INFO } from '../data';

interface HeroProps {
  setView: (view: ViewState) => void;
}

export default function Hero({ setView }: HeroProps) {
  return (
    <section 
      id="hero-section" 
      className="relative min-h-[calc(100vh-6rem)] flex items-center justify-center overflow-hidden bg-stone-950 py-16 px-4 md:px-8"
    >
      {/* Background Cinematic Visual & Tint Gradients */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/bridal-prep.jpg" 
          alt="Luxury Studio Backdrop" 
          className="w-full h-full object-cover object-center opacity-30 transform scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
          referrerPolicy="no-referrer"
        />
        {/* Radial ambient shine and dark solid gradients for Dior-like quality */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/75 to-stone-900/40" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-stone-950/20 to-stone-950/90" />
      </div>

      {/* Hero Core Card Container */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        
        {/* Experience Label Badge */}
        <div 
          id="hero-badge"
          className="inline-flex items-center space-x-2 border border-amber-300/25 bg-amber-500/5 backdrop-blur-md px-4 py-1.5 rounded-full mb-8 transform hover:scale-[1.02] transition-transform duration-300 pointer-events-auto"
        >
          <Award className="w-3.5 h-3.5 text-amber-300" />
          <span className="font-sans text-[10px] tracking-[0.25em] text-amber-200 uppercase font-medium">
            {STUDIO_INFO.experience} • EUROPE
          </span>
        </div>

        {/* Cinematic Main Headings */}
        <h1 
          id="hero-title"
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-stone-100 font-light tracking-wide leading-none mb-6 max-w-4xl"
        >
          Fine Artistry For <span className="text-amber-100 italic">Bridal</span> Sovereignty
        </h1>

        <p 
          id="hero-subtitle"
          className="font-sans text-xs sm:text-base text-stone-400 tracking-wider font-light max-w-2xl mb-12 uppercase leading-relaxed"
        >
          {STUDIO_INFO.specialization}. Custom beauty files, traditional saree pleating & couture styling for refined modern brides.
        </p>

        {/* Buttons / CTA Trigger */}
        <div 
          id="hero-cta-group"
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-16"
        >
          <button
            id="hero-primary-cta"
            onClick={() => {
              setView('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-gradient-to-r from-amber-200 via-amber-300 to-amber-200 text-stone-950 font-sans text-xs tracking-[0.2em] uppercase font-semibold px-8 py-5 rounded-full hover:from-amber-100 hover:to-amber-200 active:scale-[0.98] transition-all shadow-xl shadow-amber-950/30 cursor-pointer"
          >
            <span>Book Consultation</span>
            <ArrowRight className="w-4 h-4 text-stone-950" />
          </button>
          
          <button
            id="hero-secondary-cta"
            onClick={() => {
              setView('portfolio');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto text-center border border-stone-800 hover:border-amber-300/50 bg-stone-950/60 hover:bg-stone-900/60 backdrop-blur-md text-stone-200 px-8 py-5 rounded-full font-sans text-xs tracking-[0.2em] uppercase transition-all cursor-pointer"
          >
            View Portfolio
          </button>
        </div>

        {/* Live Social Proof / Tickers */}
        <div 
          id="hero-tickers"
          className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-16 border-t border-stone-800/60 pt-10 w-full max-w-4xl"
        >
          <div className="flex flex-col items-center">
            <span className="font-serif text-3xl sm:text-4xl text-amber-200 font-light">450+</span>
            <span className="font-sans text-[9px] tracking-widest text-stone-500 uppercase mt-1">Brides Crowned</span>
          </div>
          
          <div className="flex flex-col items-center">
            <span className="font-serif text-3xl sm:text-4xl text-amber-200 font-light">100%</span>
            <span className="font-sans text-[9px] tracking-widest text-stone-500 uppercase mt-1">Luxury Products</span>
          </div>

          <div className="flex flex-col items-center col-span-2 md:col-span-1">
            <div className="flex items-center space-x-1 justify-center">
              <span className="font-serif text-3xl sm:text-4xl text-amber-200 font-light">4.9 / 5</span>
              <div className="flex text-amber-400">★ ★ ★ ★ ★</div>
            </div>
            <span className="font-sans text-[9px] tracking-widest text-stone-500 uppercase mt-1">Glow Reviews</span>
          </div>
        </div>

      </div>

      {/* Decorative vertical golden borders */}
      <div className="hidden lg:block absolute left-8 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-amber-400/25 to-transparent pointer-events-none" />
      <div className="hidden lg:block absolute right-8 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-amber-400/25 to-transparent pointer-events-none" />
    </section>
  );
}
