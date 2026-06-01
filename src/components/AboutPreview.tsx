import { ArrowRight, Star, Heart, Award } from 'lucide-react';
import { ViewState } from '../types';
import { STUDIO_INFO } from '../data';

interface AboutPreviewProps {
  setView: (view: ViewState) => void;
}

export default function AboutPreview({ setView }: AboutPreviewProps) {
  return (
    <section id="about-preview-section" className="bg-stone-900 py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background soft lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-stone-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        {/* Left Side: Gorgeous Editorial Portrait Collage */}
        <div id="about-preview-visuals" className="lg:col-span-5 relative">
          <div className="relative aspect-[3/4] w-full max-w-sm mx-auto md:max-w-md rounded-2xl overflow-hidden shadow-2xl border border-stone-800">
            <img 
              src="/images/bridal-prep.jpg" 
              alt="Vivienne Jayasinghe - Luxury Makeup Artist" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Dark elegant visual overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
          </div>

          {/* Decorative floating signature experience card */}
          <div 
            id="about-floating-experience"
            className="absolute -bottom-6 -right-2 sm:right-6 bg-stone-950/95 border border-amber-500/20 backdrop-blur-xl p-6 rounded-2xl shadow-2xl flex items-center space-x-4 max-w-xs transform hover:translate-y-[-2px] transition-transform duration-300 pointer-events-auto"
          >
            <div className="bg-amber-400/15 p-3 rounded-xl">
              <Award className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <p className="font-serif text-xl text-amber-200 font-light">12+ Years</p>
              <p className="font-sans text-[9px] tracking-widest text-stone-400 uppercase">Mastery in Europe</p>
            </div>
          </div>
        </div>

        {/* Right Side: Copywriting & Bio Details */}
        <div id="about-preview-details" className="lg:col-span-7 flex flex-col items-start pt-6 lg:pt-0">
          <span className="font-sans text-[10px] tracking-[0.25em] text-amber-300 uppercase font-semibold mb-3">
            MEET THE ARTIST
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-100 font-light mb-6 tracking-wide">
            Crowning Heritage with <span className="text-amber-100 italic">Contemporary</span> Distinction
          </h2>

          <div className="h-[1px] w-20 bg-amber-400/40 mb-8" />
          
          <p className="font-sans text-stone-300 text-sm tracking-wide leading-relaxed mb-6 font-light">
            My name is <strong className="text-amber-100 font-medium">{STUDIO_INFO.artistName}</strong>. As a European-based bridal specialist of South Asian heritage, I bridge the magnificent worlds of traditional South Indian & Sri Lankan wedding grandeur with the effortless, clean elegance of European fashion and Dior editorial standards.
          </p>

          <p className="font-sans text-stone-400 text-xs tracking-wide leading-relaxed mb-8 font-light">
            Every Tamil kanchipuram silk saree drape requires surgical mathematical precision, just as every Sinhalese Kandyan bride deserves flawless Nalalpata assembly. My mission is to ensure your skin remains beautifully-airbrushed, glowing, and pristine from your first morning sunrise rituals to the final goodbye at midnight. We treat bridal preparation as a sacred, peaceful art.
          </p>

          {/* Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full mb-10">
            <div className="flex items-start space-x-3 bg-stone-950/40 p-4 rounded-xl border border-stone-800/40">
              <Star className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-serif text-sm text-stone-200 font-medium">South Asian Expertise</h4>
                <p className="font-sans text-[11px] text-stone-500 leading-normal mt-1">
                  Absolute expertise in rich skin undertone matching, flawless saree box pleating, and cultural symmetry.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3 bg-stone-950/40 p-4 rounded-xl border border-stone-800/40">
              <Heart className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-serif text-sm text-stone-200 font-medium">Elite Luxury Kits</h4>
                <p className="font-sans text-[11px] text-stone-500 leading-normal mt-1">
                  Our services use high-end formulas by Charlotte Tilbury, Dior, and Tom Ford for outstanding heat and flash resilience.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Link button */}
          <button
            id="about-preview-cta"
            onClick={() => {
              setView('about');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group inline-flex items-center space-x-3 text-amber-100 hover:text-amber-200 font-sans text-xs tracking-widest uppercase font-medium mt-2 transition-all cursor-pointer"
          >
            <span>Read Vivienne&apos;s Full Story & Philosophy</span>
            <ArrowRight className="w-4 h-4 text-amber-300 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}
