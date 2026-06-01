import { Award, Clock, Star, Heart, CheckCircle2, Crown, Sparkles } from 'lucide-react';
import { STUDIO_INFO } from '../data';

export default function AboutSection() {
  const timelineEvents = [
    {
      year: "2014 - 2016",
      title: "Vogue Academies & London Couture Training",
      location: "London, UK",
      desc: "Completed foundation cosmetic architectural styling. Interned under elite makeup designers, styling events for high-fashion runway lines and London bridal exhibits."
    },
    {
      year: "2016 - 2018",
      title: "South Asian Saree & Heritage Gem Mastery",
      location: "Chennai & Colombo",
      desc: "Intensive training with Indian textile artists to master traditional Kanchipuram silk pleating, Mathapathi alignment, and Kandyan Osariya draping with absolute symmetry."
    },
    {
      year: "2018 - 2021",
      title: "Senior Stylist at Dior Elite Lounge",
      location: "Paris, France",
      desc: "Delivered customized high-end skin consultations and makeup transformations. Gained extensive training in photo-resistant formulations and all-weather long wear."
    },
    {
      year: "2021 - Present",
      title: "Founder of Vivienne Luxury Portfolio Studio",
      location: "Paris & European Tour",
      desc: "Launched Europe's premiere bridal experience, catering exclusively to Tamil, Sinhala, and European fusion brides. Over 450+ brides styled internationally."
    }
  ];

  const certifications = [
    "Dior Premium Skin & Shade Formulation Mastery (Paris)",
    "London Fashion Academy Advanced Media & HD Make-Up Certificate",
    "Traditional Kandyan Bride Ornate Draping and Securing Expert Guild",
    "Elite Tamil Traditional Kanchipuram Silk Saree Pleating Credential",
    "Vogue Photogenic Longevity & Corrective Color Sculpting Course"
  ];

  const luxuryBrands = [
    { name: "Dior Beauty", origin: "Paris, France", desc: "For flawless, feather-light velvet skin bases that endure harsh flash layouts." },
    { name: "Charlotte Tilbury", origin: "London, UK", desc: "For that signature glowing, romantic visual shimmer and candlelit airbrushed finish." },
    { name: "Tom Ford Cosmetics", origin: "Milano, Italy", desc: "Ultra-luxury contour pigments and pigments designed for stunning high-fidelity photography." },
    { name: "NARS Luxury Matte", origin: "New York, USA", desc: "Pristine, non-flashback concealers and setting matrices optimized for South Asian undertones." },
    { name: "Embryolisse Skincare", origin: "Paris, France", desc: "High-lipid cult-favourite hydration preps to create an ultra-smooth dermal canvas." }
  ];

  return (
    <div id="about-page" className="bg-stone-950 pb-24 text-stone-300">
      
      {/* Header Banner */}
      <section className="relative py-24 bg-stone-900 border-b border-stone-800 flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/5 via-stone-950/80 to-stone-950/95" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="font-sans text-[10px] tracking-[0.25em] text-amber-300 uppercase font-bold mb-4 block">
            ABOUT VIVIENNE
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-wide mb-6">
            The Woman Behind the <span className="text-amber-100 italic">Signature</span> Glow
          </h1>
          <div className="h-[1px] w-24 bg-amber-400/40 mx-auto mb-6" />
          <p className="font-sans text-xs sm:text-sm text-stone-400 tracking-wider uppercase max-w-2xl mx-auto leading-relaxed font-light">
            Bringing elite European cosmetic practices together with South Asian matrimonial splendor.
          </p>
        </div>
      </section>

      {/* Main artist story & portrait */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Col: Creative Portrait Layout */}
        <div className="lg:col-span-5 relative">
          <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden border border-stone-850 shadow-2xl">
            <img 
              src="/images/makeup-desk.jpg"
              alt="Vivienne Jayasinghe working in atelier"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
          </div>
          {/* Accent decoration */}
          <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-amber-300/30" />
          <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-amber-300/30" />
        </div>

        {/* Right Col: Storytelling copy */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <h3 className="font-serif text-2xl sm:text-3xl text-white font-light tracking-wide mb-6">
            Every wedding morning is a <span className="text-amber-200 italic">sacred canvas</span>.
          </h3>
          <p className="font-sans text-stone-300 text-sm tracking-wide leading-relaxed mb-5 font-light">
            I am a romantic and a perfectionist. Getting ready on your wedding morning shouldn&apos;t feel stressful or rushed—it should feel like entering a luxurious editorial dressing room at Milan Fashion Week. This is why I started my custom concierge bridal service in Europe.
          </p>
          <p className="font-sans text-stone-400 text-xs tracking-wide leading-relaxed mb-5 font-light">
            Born to Sri Lankan parents and trained in the world-class institutes of London and Paris, I quickly realized that many South Asian brides in Europe struggled to find makeup designers who knew how to treat rich-melanated skin tones. Oftentimes, traditional makeup looked gray, powdery, or heavy, and finding someone who could align traditional mathapathis or drape a Kanchipuram silk saree with haute expertise was nearly impossible.
          </p>
          <p className="font-sans text-stone-400 text-xs tracking-wide leading-relaxed mb-6 font-light">
            By combining high-end skincare, advanced HD airbrush techniques, and precise drape architecture, we create the signature &quot;Aurelia Glow&quot;—skin that feels incredibly light, looks exceptionally natural in person, and stands with majestic high-definition beauty on video and film.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch gap-6 border-t border-stone-850 pt-8 mt-4">
            <div className="flex-1">
              <span className="font-serif text-xs text-amber-200 uppercase font-semibold">THE TECHNIQUE</span>
              <p className="font-sans text-[11px] text-stone-500 mt-2 font-light leading-relaxed">
                Micro-layering liquids and powders using Japanese custom brushes to eliminate flat-matte skin, giving you a beautiful glass-like translucency that lasts for hours.
              </p>
            </div>
            <div className="w-[1px] bg-stone-900 hidden sm:block" />
            <div className="flex-1">
              <span className="font-serif text-xs text-amber-200 uppercase font-semibold">THE PROMISE</span>
              <p className="font-sans text-[11px] text-stone-500 mt-2 font-light leading-relaxed">
                Complete, flawless cleanliness, brand-new single-use lashes, sterilized instruments, and a devoted, continuous bridal service focus on only you.
              </p>
            </div>
          </div>
        </div>

      </section>

      {/* Timeline Journey Section */}
      <section className="bg-stone-900 py-24 px-4 sm:px-6 lg:px-8 border-y border-stone-850">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-[9px] tracking-[0.25em] text-amber-300 uppercase font-bold mb-3 block">
              CHRONOLOGY
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-light tracking-wide">
              The Journey of <span className="text-amber-100 italic">Bridal Mastery</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {timelineEvents.map((item, index) => (
              <div 
                key={index} 
                className="bg-stone-950 p-6 rounded-2xl border border-stone-850 relative group hover:border-amber-400/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="font-sans text-[10px] tracking-widest text-amber-300 font-semibold uppercase block mb-3">
                    {item.year}
                  </span>
                  <h4 className="font-serif text-lg text-white font-light mb-2 leading-snug">
                    {item.title}
                  </h4>
                  <p className="font-sans text-[9px] tracking-wider text-stone-500 uppercase font-medium mb-4">
                    📍 {item.location}
                  </p>
                  <p className="font-sans text-xs text-stone-400 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
                {/* Visual numbers decorative */}
                <div className="text-stone-900 font-serif text-5xl font-light absolute right-4 bottom-4 select-none opacity-20 pointer-events-none group-hover:text-amber-300/10 transition-colors">
                  0{index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications and Brand philosophy */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Side: Guarantees & Credentials */}
        <div className="lg:col-span-6 flex flex-col space-y-8">
          <div>
            <span className="font-sans text-[9px] tracking-[0.25em] text-amber-300 uppercase font-semibold block mb-3">
              MÉTIER CREDENTIALS
            </span>
            <h3 className="font-serif text-3xl text-white font-light tracking-wide mb-6">
              Certified Luxury Formulations
            </h3>
            <p className="font-sans text-stone-400 text-xs tracking-wide leading-relaxed font-light mb-8">
              True professional makeup is a mixture of science, anatomy, and high art. Vivienne remains certified by the world&apos;s leading institutions to ensure the highest international safety, health, and cosmetic standards.
            </p>
          </div>

          <div className="flex flex-col space-y-4">
            {certifications.map((cert, idx) => (
              <div key={idx} className="flex items-center space-x-3 bg-stone-900/50 p-4.5 rounded-xl border border-stone-850/60">
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="font-sans text-xs text-stone-250 leading-normal font-light">{cert}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Luxury Cosmetic Ingredients displayed */}
        <div className="lg:col-span-6 bg-stone-905 p-8 sm:p-10 rounded-2xl border border-stone-800 shadow-2xl relative">
          <div className="absolute top-6 right-6 text-amber-300/10 font-serif text-8xl pointer-events-none font-light">
            Dior
          </div>
          
          <span className="font-sans text-[9px] tracking-[0.25em] text-amber-300 uppercase font-semibold block mb-3">
            THE ATELIER MAKEUP KIT
          </span>
          <h3 className="font-serif text-2xl text-white font-light tracking-wide mb-6">
            Elite Products formulation
          </h3>
          <p className="font-sans text-stone-400 text-xs tracking-wide leading-relaxed font-light mb-8">
            Your skin deserves only the absolute best, highly filtered, allergen-free luxury cosmetic bases. We do not use commercial high-street makeup products.
          </p>

          <div className="flex flex-col space-y-6">
            {luxuryBrands.map((brand, bIdx) => (
              <div key={bIdx} className="border-b border-stone-850 pb-5 last:border-0 last:pb-0">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-serif text-sm text-stone-100 font-medium tracking-wide">
                    {brand.name}
                  </span>
                  <span className="font-sans text-[9px] tracking-widest text-stone-500 uppercase font-semibold">
                    {brand.origin}
                  </span>
                </div>
                <p className="font-sans text-xs text-stone-400 leading-normal font-light">
                  {brand.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </section>

    </div>
  );
}
