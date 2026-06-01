import { TESTIMONIALS } from '../data';
import { Star, MessageSquare, Quote, Sparkles, Video, Play, CheckCircle2 } from 'lucide-react';

export default function TestimonialsSection() {
  const ratingStats = {
    average: "4.95",
    totalReviews: 248,
    distribution: [
      { stars: 5, percentage: 96 },
      { stars: 4, percentage: 4 },
      { stars: 3, percentage: 0 },
      { stars: 2, percentage: 0 },
      { stars: 1, percentage: 0 }
    ]
  };

  const videoPlaceholders = [
    {
      title: "Priyanthi Sivarajah - Wedding Highlights",
      duration: "02:45",
      coverImage: "/images/tamil-bride.jpg",
      type: "Tamil Traditional, Château de Chantilly"
    },
    {
      title: "Nimasha Abeyratne - Morning prep review",
      duration: "01:30",
      coverImage: "/images/sinhalese-bride.jpg",
      type: "Sinhalese Osariya styling, Frankfurt"
    }
  ];

  return (
    <div id="testimonials-page" className="bg-stone-950 pb-24 text-stone-300">
      
      {/* Header Banner */}
      <section className="relative py-24 bg-stone-900 border-b border-stone-800 flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/5 via-stone-950/80 to-stone-950/95" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="font-sans text-[10px] tracking-[0.25em] text-amber-300 uppercase font-bold mb-4 block">
            BRIDAL DEVOTION
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light tracking-wide mb-6">
            Praise from Our <span className="text-amber-100 italic">Sovereign</span> Brides
          </h1>
          <div className="h-[1px] w-24 bg-amber-400/40 mx-auto mb-6" />
          <p className="font-sans text-xs sm:text-sm text-stone-400 tracking-wider uppercase max-w-2xl mx-auto leading-relaxed font-light">
            Read the emotional testimonies of South Asian brides who entrusted their dreams to Vivienne.
          </p>
        </div>
      </section>

      {/* Trust & Quantitative Review Statistics Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Side: Stats Breakdowns */}
        <div className="lg:col-span-4 bg-stone-900 p-8 sm:p-10 rounded-3xl border border-stone-850 shadow-xl flex flex-col justify-center">
          <div className="text-center mb-6">
            <span className="font-serif text-5xl text-amber-300 font-light leading-none">{ratingStats.average}</span>
            <span className="block text-stone-400 text-xs tracking-wider uppercase mt-2">Atelier Average Rating</span>
            <div className="flex justify-center text-amber-400 mt-2.5">
              ★ ★ ★ ★ ★
            </div>
            <span className="block text-stone-500 text-[10px] font-sans mt-1">Based on {ratingStats.totalReviews} verified brides</span>
          </div>

          <div className="space-y-3.5 pt-4 border-t border-stone-800">
            {ratingStats.distribution.map((row) => (
              <div key={row.stars} className="flex items-center text-xs font-sans text-stone-450 gap-2">
                <span className="w-3 text-right">{row.stars}★</span>
                <div className="flex-grow bg-stone-950 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-amber-300 h-full rounded-full"
                    style={{ width: `${row.percentage}%` }}
                  />
                </div>
                <span className="w-6 text-right text-stone-400 font-light">{row.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Showcase Quote Typography banner */}
        <div className="lg:col-span-8 text-left relative p-8">
          <Quote className="absolute top-0 left-0 w-20 h-20 text-stone-900/40 -z-5 animate-pulse" />
          <h2 className="font-serif text-2xl sm:text-3xl text-stone-100 font-light italic leading-relaxed tracking-wide mb-8 z-10 relative">
            &quot;Vivienne has a divine talent. She handled my traditional Tamil silk saree, jewelry security, and HD makeup so flawlessly, keeping me completely calm and serene on my hectic marriage morning. My skin looked completely poreless both in person and on the 4K camera!&quot;
          </h2>
          <div>
            <span className="font-serif text-sm text-amber-200 uppercase font-medium">Priyanthi Sivarajah</span>
            <span className="block text-stone-500 text-[10px] tracking-widest uppercase font-sans mt-0.5">
              Paris, France Chateau Bride
            </span>
          </div>
        </div>

      </section>

      {/* Main Testimonial Reviews grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div id="testimonial-cards-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review) => (
            <div 
              key={review.id}
              id={`review-card-${review.id}`}
              className="bg-stone-900 p-8 rounded-2xl border border-stone-850 hover:border-amber-400/20 transition-all duration-300 flex flex-col justify-between shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between mb-4.5 border-b border-stone-850 pb-4">
                  <div className="flex items-center space-x-3 text-left">
                    <div className="w-11 h-11 rounded-full overflow-hidden border border-stone-800">
                      <img 
                        src={review.image} 
                        alt={review.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h4 className="font-serif text-xs text-stone-100 font-semibold tracking-wide">{review.name}</h4>
                      <p className="font-sans text-[9px] text-stone-500 leading-normal mt-0.5">{review.role}</p>
                    </div>
                  </div>
                  
                  {/* Star Rating */}
                  <div className="flex text-amber-400 text-xs shrink-0 select-none">
                    {"★".repeat(review.rating)}
                  </div>
                </div>

                <Quote className="w-5 h-5 text-amber-300/35 mb-2.5" />
                <p className="font-sans text-stone-300 text-xs tracking-wide leading-relaxed font-light italic mb-6">
                  &quot;{review.content}&quot;
                </p>
              </div>

              <div className="flex items-center justify-between text-[10px] font-sans text-stone-500 font-light border-t border-stone-850/60 pt-4 mt-auto">
                <span>Verified Match Session</span>
                <span>{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cinematic Video Testimonials Walkthrough Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-stone-900/60 border-t border-stone-900 text-center">
        <div className="max-w-7xl mx-auto">
          
          <div className="max-w-2xl mx-auto mb-16 text-center">
            <span className="font-sans text-[9px] tracking-[0.25em] text-amber-300 uppercase font-semibold block mb-3">
              CINEMATIC EVIDENCE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-light tracking-wide">
              Video Review & <span className="text-amber-100 italic">Bridal Glow</span> diaries
            </h2>
            <p className="font-sans text-[11px] text-stone-500 leading-normal max-w-lg mx-auto mt-2">
              Step inside our luxury dressing sessions. Watch real unedited reaction clips and bride interview files.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {videoPlaceholders.map((vid, idx) => (
              <div 
                key={idx}
                className="bg-stone-900 rounded-3xl overflow-hidden border border-stone-850 shadow-2xl relative group"
              >
                {/* Visual Backdrop image */}
                <div className="relative h-64 sm:h-80 overflow-hidden">
                  <img 
                    src={vid.coverImage} 
                    alt={vid.title} 
                    className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-stone-950/50 group-hover:bg-stone-950/45 transition-colors" />
                  
                  {/* Glowing custom play circle icon */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-14 h-14 rounded-full bg-amber-300 text-stone-950 flex items-center justify-center shadow-2xl group-hover:bg-amber-200 group-hover:scale-110 transition-all">
                      <Play className="w-6 h-6 fill-stone-950 translate-x-0.5 text-stone-950" />
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 bg-stone-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-stone-800 text-[9px] font-sans tracking-widest text-stone-300">
                    ⏱ {vid.duration}
                  </div>
                </div>

                {/* Cover Copywrite */}
                <div className="p-6 text-left border-t border-stone-850">
                  <span className="font-sans text-[9px] tracking-wide uppercase text-amber-300 font-semibold">
                    {vid.type}
                  </span>
                  <h4 className="font-serif text-sm sm:text-base text-white font-light tracking-wide mt-1 leading-snug">
                    {vid.title}
                  </h4>
                  <p className="font-sans text-[10px] text-stone-500 font-light mt-1.5">
                    Click to load verified wedding cinematography reels.
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-6 mt-16 text-xs text-stone-450 font-sans font-light">
            <span className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-amber-300" />
              <span>Full Licensing Consent Recieved</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-amber-300" />
              <span>Dermatologically Certified Formulas</span>
            </span>
          </div>

        </div>
      </section>

    </div>
  );
}
