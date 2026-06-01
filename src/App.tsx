import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import AboutPreview from './components/AboutPreview';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import PortfolioSection from './sections/PortfolioSection';
import TestimonialsSection from './sections/TestimonialsSection';
import ContactSection from './sections/ContactSection';
import { ViewState } from './types';
import { SERVICES, STUDIO_INFO, PORTFOLIO, INSTAGRAM_POSTS } from './data';
import { Sparkles, Heart, Award, ArrowRight, Instagram, Star, Sliders } from 'lucide-react';

export default function App() {
  const [currentView, setView] = useState<ViewState>('home');
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isDesktop, setIsDesktop] = useState(false);

  // Monitor cursor positions on big screens for luxury glow cursor
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    const checkDevice = () => {
      setIsDesktop(window.innerWidth > 1024);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Home Page component containing abbreviated sections for gorgeous flow
  const renderHomeView = () => {
    return (
      <div id="home-view" className="animate-fade-in">
        {/* Cinematic Hero */}
        <Hero setView={setView} />

        {/* Storytelling bio teaser */}
        <AboutPreview setView={setView} />

        {/* Featured Services Grid Teaser */}
        <section id="home-featured-services" className="bg-stone-950 py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="font-sans text-[9px] tracking-[0.25em] text-amber-300 uppercase font-bold mb-3 block">
                CREATIONS MENU
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-100 font-light tracking-wide mb-4">
                Our Signature <span className="text-amber-100 italic">Beauties</span>
              </h2>
              <div className="h-[1px] w-12 bg-amber-400/40 mx-auto mt-6" />
            </div>

            {/* Teaser Servs Cards Grid (Showing first 3) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {SERVICES.slice(0, 3).map((service) => (
                <div 
                  key={service.id}
                  id={`home-service-${service.id}`}
                  className="bg-stone-900 border border-stone-850 rounded-2xl overflow-hidden hover:border-amber-400/20 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative h-60 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent" />
                    <div className="absolute top-4 right-4 bg-stone-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-stone-800 text-[11px] text-amber-200 uppercase font-semibold">
                      {service.price}
                    </div>
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-between items-start">
                    <div>
                      <span className="font-sans text-[9px] tracking-wider text-stone-550 uppercase block mb-2">
                        {service.duration} • VIP Service
                      </span>
                      <h4 className="font-serif text-lg text-white font-light tracking-wide mb-3 leading-snug">
                        {service.title}
                      </h4>
                      <p className="font-sans text-xs text-stone-400 leading-relaxed font-light mb-6">
                        {service.description.substring(0, 130)}...
                      </p>
                    </div>
                    
                    <button
                      onClick={() => {
                        setView('services');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="group flex items-center space-x-2 text-amber-200 hover:text-amber-150 font-sans text-[10px] tracking-wider uppercase font-semibold transition-colors mt-auto cursor-pointer"
                    >
                      <span>Package Details</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Secondary trigger button to complete catalog */}
            <div className="text-center">
              <button
                onClick={() => {
                  setView('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-stone-900 border border-stone-800 hover:border-amber-300 text-stone-200 px-8 py-4.5 rounded-full font-sans text-xs tracking-widest uppercase transition-colors cursor-pointer"
              >
                Explore Complete Services Menu
              </button>
            </div>
          </div>
        </section>

        {/* Editorial Portfolio Preview Section */}
        <section id="home-portfolio-preview" className="bg-stone-900 py-24 px-4 sm:px-6 lg:px-8 border-y border-stone-850">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-baseline justify-between mb-16 gap-6">
              <div className="text-left">
                <span className="font-sans text-[9px] tracking-[0.25em] text-amber-300 uppercase font-bold mb-3 block">
                  CULTURE HIGHLIGHTS
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-stone-100 font-light tracking-wide">
                  The Sovereign <span className="text-amber-100 italic">Bridal Looks</span>
                </h2>
              </div>
              <button
                onClick={() => {
                  setView('portfolio');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group flex items-center space-x-2 text-amber-100 font-sans text-xs tracking-widest uppercase font-semibold hover:text-amber-200 transition-colors cursor-pointer"
              >
                <span>Browse Full Editorial catalog</span>
                <ArrowRight className="w-4 h-4 text-amber-300 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Curated Grid Selection block */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {PORTFOLIO.slice(0, 4).map((item) => (
                <div 
                  key={item.id}
                  onClick={() => {
                    setView('portfolio');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="relative aspect-[3/4] rounded-xl overflow-hidden border border-stone-850 shadow-xl group cursor-pointer"
                >
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-left">
                    <span className="font-sans text-[8px] tracking-wider text-amber-300 uppercase font-semibold">
                      {item.category} Look
                    </span>
                    <h4 className="font-serif text-sm text-stone-100 font-light tracking-wide mt-1 leading-snug">
                      {item.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Vivienne Atelier section */}
        <section id="why-choose-us" className="bg-stone-950 py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="font-sans text-[9px] tracking-[0.25em] text-amber-300 uppercase font-bold mb-3 block">
                ATELIER PHILOSOPHY
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-stone-100 font-light tracking-wide">
                Exquisite Styling, <span className="text-amber-100 italic">Flawless</span> Security
              </h2>
              <div className="h-[1px] w-12 bg-amber-400/40 mx-auto mt-6" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Dior & Tom Ford Formulation",
                  desc: "Zero industrial commercial chemicals. Only pure multi-layer luxury emulsions engineered to withstand extreme photography lighting and high teardrop resistance.",
                  icon: <Sparkles className="w-6 h-6 text-amber-300" />
                },
                {
                  title: "Exact Saree Draper Architect",
                  desc: "Specialist calculations for traditional box pleating on heavy South Indian silk sarees, and Kandyan Sri Lankan Osariya drapes. Pins are completely hidden and safety-locked.",
                  icon: <Sliders className="w-6 h-6 text-amber-300" />
                },
                {
                  title: "Skin & Tone Undertone Master",
                  desc: "No white cast, flash-backs, or mismatched gray jaws. Experts in correcting dark circles and matching warm,-olive, or terracotta melanated undertones.",
                  icon: <Award className="w-6 h-6 text-amber-300" />
                },
                {
                  title: "Auspicious Timing Margins",
                  desc: "We understand Tamil Muhurthams and Sinhalese Poruwa timing routines. We secure an exact timetable, arriving as early as 04:00 AM to guarantee a serene preparation morning.",
                  icon: <Star className="w-6 h-6 text-amber-300" />
                },
                {
                  title: "Surgical Hygiene Routine",
                  desc: "Fresh sterilized hair accessories, single-use spatulas, sanitized layout surfaces, and continuous disinfectant processes before touching dermal cells.",
                  icon: <Heart className="w-6 h-6 text-amber-300" />
                },
                {
                  title: "Continuous European Concierge",
                  desc: "Available for destination travel from our central Paris studio directly to châteaux, country, or luxury resort estates across the European continent.",
                  icon: <span className="font-serif text-amber-300 text-lg font-bold">EU</span>
                }
              ].map((value, idx) => (
                <div 
                  key={idx}
                  className="bg-stone-900 border border-stone-850 p-8 rounded-2xl hover:border-amber-400/10 transition-colors text-left"
                >
                  <div className="bg-stone-950 p-3.5 rounded-xl inline-block mb-5 border border-stone-800">
                    {value.icon}
                  </div>
                  <h4 className="font-serif text-base text-stone-100 font-medium tracking-wide mb-2">
                    {value.title}
                  </h4>
                  <p className="font-sans text-xs text-stone-400 leading-relaxed font-light">
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Instagram/Social Inspired Reels layout */}
        <section id="social-showcase" className="bg-stone-900 py-24 px-4 sm:px-6 lg:px-8 border-t border-stone-850">
          <div className="max-w-7xl mx-auto">
            
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="font-sans text-[9px] tracking-[0.25em] text-amber-300 uppercase font-semibold block mb-3">
                @VIVIENNE.BRIDAL.ARTISTRY
              </span>
              <h2 className="font-serif text-3xl text-white font-light tracking-wide">
                Salon Diary & <span className="text-amber-100 italic">Live Feed</span>
              </h2>
              <p className="font-sans text-xs text-stone-500 leading-normal mt-2">
                Join our visual beauty notes files. Verified live looks from our official Instagram.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {INSTAGRAM_POSTS.map((post) => (
                <div 
                  key={post.id}
                  className="bg-stone-950 border border-stone-850 rounded-2xl overflow-hidden relative group"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.caption} 
                      className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-55s cursor-pointer"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Hover visual */}
                    <div className="absolute inset-0 bg-stone-950/80 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5 text-left">
                      <div className="flex items-center space-x-4 text-xs font-sans text-amber-300 mb-2 font-medium">
                        <span>❤️ {post.likes}</span>
                        <span>💬 {post.comments}</span>
                      </div>
                      <p className="font-sans text-[11px] text-stone-300 leading-normal font-light">
                        {post.caption}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Large Premium CTA Banner */}
        <section id="home-cta-banner" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-stone-950 border-t border-stone-900 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/90 to-transparent z-0" />
          
          <div className="relative z-10 max-w-4xl mx-auto">
            <span className="font-sans text-[10px] tracking-[0.25em] text-amber-300 uppercase font-bold mb-4 block">
              DREAM LOOK SECURED
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-light tracking-wide leading-tight mb-8">
              Ready For Your Dream <span className="text-amber-100 italic">Bridal Glow</span>?
            </h2>
            <div className="h-[1px] w-20 bg-amber-400/40 mx-auto mb-10" />
            <p className="font-sans text-xs sm:text-sm text-stone-400 tracking-wider font-light max-w-2xl mx-auto leading-relaxed mb-12">
              Spaces are extremely restricted during our European South Asian matrimonial season peaks. Claim your individual wedding morning block with Vivienne now to secure peace of mind.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
              <button
                onClick={() => {
                  setView('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto text-center bg-gradient-to-r from-amber-200 via-amber-300 to-amber-200 text-stone-950 font-sans text-xs tracking-widest uppercase font-bold py-4.5 px-8 rounded-full shadow-lg hover:from-amber-100 hover:to-amber-200 transition-all cursor-pointer"
              >
                Inquire Wedding Dates
              </button>
              <a 
                href={STUDIO_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto text-center border border-stone-800 hover:border-amber-300 bg-stone-900/40 hover:bg-stone-900 backdrop-blur text-stone-300 py-4.5 px-8 rounded-full font-sans text-xs tracking-widest uppercase transition-colors block"
              >
                Direct WhatsApp Chat
              </a>
            </div>
          </div>
        </section>
      </div>
    );
  };

  const renderActiveView = () => {
    switch (currentView) {
      case 'home':
        return renderHomeView();
      case 'about':
        return <AboutSection />;
      case 'services':
        return <ServicesSection setView={setView} />;
      case 'portfolio':
        return <PortfolioSection />;
      case 'testimonials':
        return <TestimonialsSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return renderHomeView();
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans tracking-wide select-none antialiased relative selection:bg-amber-300 selection:text-stone-950">
      
      {/* Luxury Background Glow Cursor Accent (Desktop only) */}
      {isDesktop && (
        <div 
          id="custom-luxury-cursor"
          className="fixed pointer-events-none w-[350px] h-[350px] rounded-full bg-amber-500/3 filter blur-[78px] -translate-x-1/2 -translate-y-1/2 transition-opacity z-1 max-w-[100vw]"
          style={{ 
            left: `${cursorPos.x}px`, 
            top: `${cursorPos.y}px` 
          }}
        />
      )}

      {/* Primary Sticky Header */}
      <Navbar currentView={currentView} setView={setView} />

      {/* Active Routing viewport */}
      <main id="routing-viewport" className="pb-16 sm:pb-0">
        {renderActiveView()}
      </main>

      {/* Sticky Mobile bottom navigation CTA bar (Thumb friendly) */}
      <div 
        id="mobile-bottom-ribbon"
        className="sm:hidden fixed bottom-0 inset-x-0 bg-stone-900/90 backdrop-blur-lg border-t border-stone-800 z-40 px-4 py-3 flex items-center justify-between gap-4"
      >
        <button
          onClick={() => {
            setView('contact');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex-1 text-center bg-gradient-to-r from-amber-200 to-amber-300 text-stone-950 font-sans text-[10px] tracking-wider uppercase font-bold py-3 rounded-lg shadow-md cursor-pointer"
        >
          Book Consultation
        </button>
        <a
          href={STUDIO_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-3 border border-emerald-900 bg-emerald-500/10 text-emerald-300 rounded-lg text-xs leading-none flex items-center justify-center hover:bg-emerald-500/20 transition-colors"
          title="WhatsApp Inquiry"
        >
          ✨ WhatsApp Chat
        </a>
      </div>

      {/* Sticky Floating desktop chat bubble */}
      <a
        id="desktop-floating-cta"
        href={STUDIO_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden sm:flex fixed bottom-6 right-6 z-40 bg-stone-900/95 border border-amber-500/20 backdrop-blur-xl hover:border-amber-300 hover:scale-105 hover:bg-stone-850 p-4.5 rounded-2xl shadow-2xl items-center space-x-3 text-stone-200 transition-all text-xs uppercase font-sans tracking-widest cursor-pointer text-left"
        title="Direct VIP Inquiry"
      >
        <div className="relative">
          <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center font-bold text-stone-950 text-sm">
            💬
          </div>
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-amber-400 rounded-full border border-stone-900 animate-ping" />
        </div>
        <div>
          <span className="text-[10px] font-bold text-amber-200 block">Wedding date busy?</span>
          <span className="text-[9px] text-stone-500 font-light block">Direct priority WhatsApp concierge</span>
        </div>
      </a>

      {/* Global Brand Editorial Footer */}
      <Footer setView={setView} />

    </div>
  );
}
