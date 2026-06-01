import { useState } from 'react';
import { PORTFOLIO } from '../data';
import { PortfolioItem } from '../types';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { Maximize2, X, ChevronRight, Sparkles, Sliders } from 'lucide-react';

export default function PortfolioSection() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'tamil' | 'sinhala' | 'christian' | 'engagement' | 'glam'>('all');
  const [activeLightboxItem, setActiveLightboxItem] = useState<PortfolioItem | null>(null);

  const filteredPortfolio = PORTFOLIO.filter(item => {
    if (selectedFilter === 'all') return true;
    return item.category === selectedFilter;
  });

  const filterTabs = [
    { id: 'all' as const, label: 'All Looks' },
    { id: 'tamil' as const, label: 'Tamil Brides' },
    { id: 'sinhala' as const, label: 'Sinhalese Brides' },
    { id: 'christian' as const, label: 'Christian Brides' },
    { id: 'engagement' as const, label: 'Engagement looks' },
    { id: 'glam' as const, label: 'Reception / Glam' }
  ];

  return (
    <div id="portfolio-page" className="bg-stone-950 pb-24 text-stone-300">
      
      {/* Editorial Header */}
      <section className="relative py-24 bg-stone-900 border-b border-stone-800 flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/5 via-stone-950/80 to-stone-950/95" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="font-sans text-[10px] tracking-[0.25em] text-amber-300 uppercase font-bold mb-4 block">
            GALLERY OF SOVEREIGNS
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-wide mb-6">
            The Editorial <span className="text-amber-100 italic">Portfolio</span>
          </h1>
          <div className="h-[1px] w-24 bg-amber-400/40 mx-auto mb-6" />
          <p className="font-sans text-xs sm:text-sm text-stone-400 tracking-wider uppercase max-w-2xl mx-auto leading-relaxed font-light">
            Real brides styled in prestigious châteaux and luxury venues across Europe.
          </p>
        </div>
      </section>

      {/* Interactive Before/After Highlight Block */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-b border-stone-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 text-left">
            <span className="font-sans text-[9px] tracking-[0.25em] text-amber-300 uppercase font-bold mb-3 block flex items-center space-x-2">
              <Sliders className="w-3.5 h-3.5" />
              <span>INTERACTIVE DEMO</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-light tracking-wide mb-6 leading-tight">
              Honest Aesthetics, <span className="text-amber-100 italic">Unretouched</span> Luxury
            </h2>
            <p className="font-sans text-stone-300 text-sm tracking-wide leading-relaxed mb-4 font-light">
              We do not rely on aggressive beauty filters, virtual AI overlays, or heavy digital correction. Our craft lives and breathes in precise real-world layers.
            </p>
            <p className="font-sans text-stone-400 text-xs tracking-wide leading-relaxed mb-6 font-light">
              Witness the power of Vivienne&apos;s custom hydration prep, corrective undertone scaling, and high-fidelity Airbrush foundations. Drag the slider to compare our bride&apos;s clean skin vs. the complete iconic crimson crimson sari styling.
            </p>
            <div className="p-4 bg-stone-900/60 rounded-xl border border-stone-850">
              <span className="font-serif text-xs text-amber-200 uppercase font-medium">Luminous Longevity Principle:</span>
              <p className="font-sans text-[11px] text-stone-500 mt-1 font-light leading-relaxed">
                By sealing lipids and buffering sweat with micronized French powders, we construct beautiful skin that remains high-definition and non-cakey for up to 16 hours.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 w-full max-w-md mx-auto">
            {/* Embedded custom Before After Slider */}
            <BeforeAfterSlider 
              beforeImage="/images/makeup-desk.jpg"
              afterImage="/images/tamil-bride.jpg"
              beforeLabel="Clean Natural Look"
              afterLabel="Vivienne Bridal Elegance"
            />
          </div>

        </div>
      </section>

      {/* Filter Tabs & Pinterest-Inspired Gallery */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-16">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-sans text-[10px] tracking-widest uppercase transition-all border duration-300 cursor-pointer ${
                selectedFilter === tab.id
                  ? 'bg-amber-300 text-stone-950 border-amber-350 font-semibold'
                  : 'bg-stone-900/60 hover:bg-stone-900 text-stone-400 hover:text-stone-100 border-stone-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Pinterest style Masonry Gallery Grid */}
        <div 
          id="portfolio-masonry"
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 [column-fill:_balance]"
        >
          {filteredPortfolio.map((item) => (
            <div 
              key={item.id}
              id={`portfolio-item-${item.id}`}
              className="break-inside-avoid relative rounded-2xl overflow-hidden border border-stone-900 bg-stone-900 shadow-xl group cursor-pointer"
              onClick={() => setActiveLightboxItem(item)}
            >
              {/* Product Cover image */}
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500 rounded-2xl"
                referrerPolicy="no-referrer"
              />
              
              {/* Black elegant hover shading screen */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 rounded-2xl">
                <span className="font-sans text-[8px] tracking-[0.2em] text-amber-300 uppercase font-bold mb-1">
                  Maison Masterpiece • {item.category}
                </span>
                <h4 className="font-serif text-base text-white font-light tracking-wide mb-1 leading-snug">
                  {item.title}
                </h4>
                {item.brideName && (
                  <p className="font-sans text-[10px] text-stone-400 font-light mb-4">
                     {item.brideName} • {item.location}
                  </p>
                )}

                <div className="flex items-center space-x-1 text-amber-200 font-sans text-[9px] tracking-widest uppercase font-medium">
                  <span>View Editorial</span>
                  <Maximize2 className="w-3 h-3 ml-1 animate-pulse" />
                </div>
              </div>

              {/* Static visual indicator on mobile devices */}
              <div className="sm:hidden p-4 bg-stone-900/80 backdrop-blur-sm border-t border-stone-850 rounded-b-2xl">
                <p className="font-sans text-[8px] tracking-[0.2em] text-amber-300 uppercase font-bold">{item.category}</p>
                <h4 className="font-serif text-sm text-stone-200 mt-1">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* Lightbox Fullscreen Modal */}
      {activeLightboxItem && (
        <div 
          id="portfolio-lightbox"
          className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 lg:p-10 animate-fade-in"
          onClick={() => setActiveLightboxItem(null)}
        >
          <button 
            id="lightbox-close"
            className="absolute top-6 right-6 p-2 rounded-full border border-stone-800 bg-stone-900/80 text-amber-200 hover:text-amber-100 hover:scale-105 transition-all cursor-pointer"
            onClick={() => setActiveLightboxItem(null)}
          >
            <X className="w-6 h-6" />
          </button>

          <div 
            className="relative bg-stone-900 max-w-4xl w-full rounded-3xl overflow-hidden border border-stone-800/80 shadow-2xl grid grid-cols-1 md:grid-cols-12 md:max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Col: High fidelity Visual image */}
            <div className="md:col-span-7 h-[40vh] md:h-[85vh] overflow-hidden">
              <img 
                src={activeLightboxItem.image} 
                alt={activeLightboxItem.title} 
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Right Col: Metadata descriptions */}
            <div className="md:col-span-5 p-8 sm:p-10 flex flex-col justify-between overflow-y-auto max-h-[45vh] md:max-h-[85vh]">
              <div>
                <span className="font-sans text-[8px] sm:text-[9px] tracking-[0.35em] text-amber-300 uppercase font-semibold">
                  {activeLightboxItem.category.toUpperCase()} BRIDAL LOOK
                </span>
                
                <h3 className="font-serif text-xl sm:text-2xl text-white font-light tracking-wide leading-snug mt-3 mb-6">
                  {activeLightboxItem.title}
                </h3>

                <div className="h-[1px] w-16 bg-amber-400/40 mb-6" />

                <div className="space-y-4 text-xs font-sans text-stone-400 font-light">
                  {activeLightboxItem.brideName && (
                    <div className="border-b border-stone-850 pb-3">
                      <span className="text-stone-500 uppercase text-[9px] tracking-wider block">Real Couple</span>
                      <span className="text-stone-200 font-medium text-sm mt-0.5 block">{activeLightboxItem.brideName}</span>
                    </div>
                  )}

                  {activeLightboxItem.location && (
                    <div className="border-b border-stone-850 pb-3">
                      <span className="text-stone-500 uppercase text-[9px] tracking-wider block">Castle / Venue</span>
                      <span className="text-stone-200 text-sm mt-0.5 block">📍 {activeLightboxItem.location}</span>
                    </div>
                  )}

                  {activeLightboxItem.photographer && (
                    <div className="pb-1">
                      <span className="text-stone-500 uppercase text-[9px] tracking-wider block">Fine Art Photography</span>
                      <span className="text-stone-300 mt-0.5 block">📷 {activeLightboxItem.photographer}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* CTAs */}
              <div className="pt-8 border-t border-stone-850 mt-10">
                <p className="font-sans text-[10px] text-stone-500 leading-normal mb-4 font-light">
                  Love this style for your own wedding morning? Book a custom inquiry with Vivienne today.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setActiveLightboxItem(null);
                      // Inquire contact
                      window.scrollTo({ top: document.getElementById('footer')?.offsetTop, behavior: 'smooth' });
                    }}
                    className="flex-1 text-center bg-amber-300 text-stone-950 font-sans text-[10px] tracking-widest uppercase font-bold py-3.5 rounded-lg hover:bg-amber-200 transition-colors cursor-pointer"
                  >
                    Inquire Look
                  </button>
                  <a 
                    href={`https://wa.me/33612345678?text=Hello%20Vivienne,%20I%27m%20inquiring%20about%20a%20look%20similar%20to%20the%20${encodeURIComponent(activeLightboxItem.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3.5 border border-stone-800 hover:border-amber-300 text-stone-300 hover:text-amber-100 rounded-lg transition-all font-sans text-[10px] uppercase block text-center"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
