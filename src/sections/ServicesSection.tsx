import { useState } from 'react';
import { SERVICES } from '../data';
import { Service, ViewState } from '../types';
import { Check, Sparkles, Clock, Calendar, ShieldCheck, HelpCircle } from 'lucide-react';

interface ServicesSectionProps {
  setView: (view: ViewState) => void;
}

export default function ServicesSection({ setView }: ServicesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'bridal' | 'glam' | 'styling'>('all');
  const [showCompare, setShowCompare] = useState(false);

  const filteredServices = SERVICES.filter(service => {
    if (selectedCategory === 'all') return true;
    return service.category === selectedCategory;
  });

  const comparisonPackages = [
    {
      name: "Signature Bridal Classic",
      price: "€850",
      target: "Modern Registry / Fusion",
      skinPrep: "Standard Premium Skincare Prep",
      makeupType: "High Definition Airbrush",
      draping: "Standard Saree Draping / Gown pinning",
      trials: "1.5 Hour Studio Trial Included",
      kitIncluded: "Basic Retouch Kit",
      onSiteStandby: "No (Can be added hourly)"
    },
    {
      name: "Heritage Tamil Bride Elite",
      price: "€950",
      target: "Traditional Tamil Temple Weddings",
      skinPrep: "24K Gold Luxury Skin Infusion",
      makeupType: "Ultra HD Sweat-Resistant Airbrush",
      draping: "Premium Kanchipuram Silk Saree Pleating & Jewellry Set",
      trials: "2 Hour Full Consultation Block Trial Included",
      kitIncluded: "Supreme Elite Bridal Retouch Kit",
      onSiteStandby: "Yes (Up to 3 hours included)"
    },
    {
      name: "Princess Kandyan Empress",
      price: "€950",
      target: "Sinhalese Traditional Weddings",
      skinPrep: "Luminous Candlelit dermal therapy Prep",
      makeupType: "Ultra HD Sculpting Photo-finish",
      draping: "Traditional Kandyan Osariya draping & Nalalpata set",
      trials: "2 Hour Full Consultation Block Trial Included",
      kitIncluded: "Supreme Elite Bridal Retouch Kit",
      onSiteStandby: "Yes (Up to 3 hours included)"
    }
  ];

  const handleBookService = (serviceTitle: string) => {
    setView('contact');
    // Store in session storage to pre-fill event inquiry on contact page
    sessionStorage.setItem('preselectedService', serviceTitle);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="services-page" className="bg-stone-950 pb-24 text-stone-300">
      
      {/* Header */}
      <section className="relative py-24 bg-stone-900 border-b border-stone-800 flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/5 via-stone-950/80 to-stone-950/95" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="font-sans text-[10px] tracking-[0.25em] text-amber-300 uppercase font-bold mb-4 block">
            ATELIER MENU
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-wide mb-6">
            Luxury Services & <span className="text-amber-100 italic">Bridal</span> Packages
          </h1>
          <div className="h-[1px] w-24 bg-amber-400/40 mx-auto mb-6" />
          <p className="font-sans text-xs sm:text-sm text-stone-400 tracking-wider uppercase max-w-2xl mx-auto leading-relaxed font-light">
            Engineered for long-lasting perfection. Styled with deep cultural compliance.
          </p>
        </div>
      </section>

      {/* Main filterable view */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* Navigation Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {[
            { id: 'all', label: 'All Creations' },
            { id: 'bridal', label: 'Premium Bridal Packages' },
            { id: 'glam', label: 'Evening Glam & Receptions' },
            { id: 'styling', label: 'Saree Draping & Styling' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id as any)}
              className={`px-5 py-2.5 rounded-full font-sans text-xs tracking-widest uppercase transition-all border duration-300 cursor-pointer ${
                selectedCategory === tab.id
                  ? 'bg-amber-300 text-stone-950 border-amber-350 font-medium'
                  : 'bg-stone-900/60 hover:bg-stone-900 text-stone-300 border-stone-800 hover:border-amber-300/30'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Listing cards Grid */}
        <div id="services-grid" className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 mb-20">
          {filteredServices.map((service) => (
            <div 
              key={service.id} 
              id={`service-card-${service.id}`}
              className="bg-stone-900 rounded-3xl overflow-hidden border border-stone-850 hover:border-amber-400/25 transition-all duration-500 flex flex-col justify-between shadow-xl"
            >
              {/* Product Visual Photo */}
              <div className="relative h-64 sm:h-80 overflow-hidden group">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 object-center"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 bg-stone-950/80 backdrop-blur-md px-4 py-2 rounded-full border border-stone-800">
                  <span className="font-serif text-amber-200 text-sm font-medium">{service.price}</span>
                </div>
              </div>

              {/* Product Info Description */}
              <div className="p-8 sm:p-10 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-2.5 text-stone-400 mb-4 font-sans text-[10px] tracking-widest uppercase">
                    <Clock className="w-3.5 h-3.5 text-amber-300" />
                    <span>Duration: {service.duration}</span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl text-white font-light tracking-wide mb-4 leading-snug">
                    {service.title}
                  </h3>

                  <p className="font-sans text-xs text-stone-400 leading-relaxed font-light mb-8">
                    {service.description}
                  </p>

                  <p className="font-sans text-[9px] tracking-widest text-amber-300 uppercase font-semibold mb-3 border-b border-stone-850 pb-2">
                    What&apos;s Included:
                  </p>
                  
                  {/* Features list */}
                  <ul className="space-y-3 mb-10">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start text-xs text-stone-300 font-light leading-normal">
                        <Check className="w-3.5 h-3.5 text-amber-300 mr-2.5 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card footer CTA */}
                <div className="border-t border-stone-850 pt-8 flex items-center justify-between gap-4 mt-auto">
                  <button
                    id={`service-book-${service.id}`}
                    onClick={() => handleBookService(service.title)}
                    className="flex-1 text-center bg-stone-950 hover:bg-gradient-to-r hover:from-amber-400/20 hover:to-amber-400/5 hover:text-amber-200 border border-stone-800 hover:border-amber-300 text-stone-300 font-sans text-[10px] tracking-widest uppercase py-4 rounded-xl transition-all cursor-pointer"
                  >
                    Inquire This Look
                  </button>
                  <a 
                    href={`https://wa.me/33612345678?text=Hello%20Vivienne,%20I%27m%20interested%20in%20booking%20the%20${encodeURIComponent(service.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-4 border border-emerald-900/30 bg-emerald-500/5 hover:bg-emerald-500/15 text-emerald-300 hover:text-emerald-100 rounded-xl transition-all font-sans text-[10px] tracking-widest uppercase"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Dynamic Comparative Matrix Button trigger */}
        <div id="compare-trigger-block" className="flex flex-col items-center justify-center p-8 sm:p-12 bg-stone-900 border border-stone-850 rounded-3xl shadow-xl text-center mb-20">
          <Sparkles className="w-8 h-8 text-amber-300 mb-4 animate-pulse" />
          <h3 className="font-serif text-xl sm:text-2xl text-light text-white mb-2">
            Are You Booking A Multi-Day Indian/Sri Lankan Wedding?
          </h3>
          <p className="font-sans text-stone-400 text-xs tracking-wide max-w-xl mx-auto mb-6 leading-relaxed">
            Manage your various ceremonies smoothly—from Sangeet, Mehndi, to religious Muhurtham and Grand Reception parties. Compare our elite packages below.
          </p>
          <button
            id="toggle-comparison-btn"
            onClick={() => setShowCompare(!showCompare)}
            className="bg-amber-300 text-stone-950 font-sans text-[10px] tracking-[0.2em] uppercase font-bold px-8 py-4 rounded-xl hover:bg-amber-200 transition-colors cursor-pointer"
          >
            {showCompare ? "Hide Comparison Matrix" : "Open Comparative Matrix"}
          </button>
        </div>

        {/* Comparison grid container */}
        {showCompare && (
          <div id="comparison-table-wrapper" className="overflow-x-auto rounded-3xl border border-stone-850 bg-stone-900 shadow-2xl p-4 sm:p-8 animate-fade-in mb-20">
            <table className="w-full text-left font-sans text-xs border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-stone-800">
                  <th className="py-4 px-4 font-serif text-base text-amber-200 font-normal">Package Feature</th>
                  {comparisonPackages.map((pkg, i) => (
                    <th key={i} className="py-4 px-4 font-serif text-base text-white font-light text-center w-1/4">
                      {pkg.name}
                      <span className="block font-sans text-xs text-amber-300 mt-1">{pkg.price}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-850 text-stone-300 font-light">
                <tr>
                  <td className="py-4 px-4 font-medium text-stone-100">Ideal For</td>
                  {comparisonPackages.map((pkg, i) => (
                    <td key={i} className="py-4 px-4 text-center text-stone-400">{pkg.target}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-4 px-4 font-medium text-stone-100">Skincare Prep</td>
                  {comparisonPackages.map((pkg, i) => (
                    <td key={i} className="py-4 px-4 text-center text-stone-400">{pkg.skinPrep}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-4 px-4 font-medium text-stone-100">Cosmetics Type</td>
                  {comparisonPackages.map((pkg, i) => (
                    <td key={i} className="py-4 px-4 text-center text-stone-400">{pkg.makeupType}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-4 px-4 font-medium text-stone-100">Traditional Drape Set</td>
                  {comparisonPackages.map((pkg, i) => (
                    <td key={i} className="py-4 px-4 text-center text-stone-400">{pkg.draping}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-4 px-4 font-medium text-stone-100">Bridal Trial</td>
                  {comparisonPackages.map((pkg, i) => (
                    <td key={i} className="py-4 px-4 text-center text-stone-400">{pkg.trials}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-4 px-4 font-medium text-stone-100">Retouch Support kit</td>
                  {comparisonPackages.map((pkg, i) => (
                    <td key={i} className="py-4 px-4 text-center text-stone-450">{pkg.kitIncluded}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-4 px-4 font-medium text-stone-100">On-Site Standby</td>
                  {comparisonPackages.map((pkg, i) => (
                    <td key={i} className="py-4 px-4 text-center text-stone-450">{pkg.onSiteStandby}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-4 px-4 font-medium text-stone-100">Select</td>
                  {comparisonPackages.map((pkg, i) => (
                    <td key={i} className="py-4 px-4 text-center pt-3">
                      <button
                        onClick={() => handleBookService(pkg.name)}
                        className="bg-stone-950 border border-stone-800 hover:border-amber-300 text-stone-200 hover:text-amber-100 px-4 py-2 rounded-lg font-sans text-[9px] tracking-widest uppercase transition-all"
                      >
                        Inquire Look
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Quality Assurances */}
        <div id="services-assurances" className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 bg-stone-900/40 p-10 rounded-3xl border border-stone-900">
          <div className="flex flex-col items-center text-center p-4">
            <ShieldCheck className="w-8 h-8 text-amber-300 mb-3" />
            <span className="font-serif text-sm text-stone-100 font-medium mb-1.5">Auspicious Scheduling</span>
            <p className="font-sans text-[11px] text-stone-500 leading-normal">
              Fully compliant with early morning South Asian muhurtham rituals. Backups and schedule timing margins are rigorously managed.
            </p>
          </div>
          
          <div className="flex flex-col items-center text-center p-4">
            <Calendar className="w-8 h-8 text-amber-300 mb-3" />
            <span className="font-serif text-sm text-stone-100 font-medium mb-1.5">Flexible Travel</span>
            <p className="font-sans text-[11px] text-stone-500 leading-normal">
              Outfitted with premium lightweight travel gear to deliver high-quality styling in hotels, private villas, or castles across Europe.
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-4">
            <HelpCircle className="w-8 h-8 text-amber-300 mb-3" />
            <span className="font-serif text-sm text-stone-100 font-medium mb-1.5">Free Shade-Matching</span>
            <p className="font-sans text-[11px] text-stone-500 leading-normal">
              Complimentary tone-matching. Over 45+ luxury liquid foundation shades stocked for precise skin undertone balance.
            </p>
          </div>
        </div>

      </section>

    </div>
  );
}
