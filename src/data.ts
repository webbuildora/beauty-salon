import { Service, PortfolioItem, Testimonial, FAQItem } from './types';

export const STUDIO_INFO = {
  name: "Vivienne Luxury Artistry",
  title: "European Luxury Bridal Makeup Studio",
  artistName: "Vivienne Jayasinghe",
  experience: "12+ Years Experience",
  specialization: "Tamil, Sinhalese & South Asian Luxury Bridal Artistry",
  location: "Paris, France & European Travel",
  whatsappUrl: "https://wa.me/33612345678?text=Hello%20Vivienne,%20I%27d%20like%20to%20inquire%20about%20your%20luxury%20bridal%20makeup%20services.",
  instagramUrl: "https://instagram.com/vivienne.bridal.artistry",
  email: "bookings@vivienneartistry.com",
  phone: "+33 6 12 34 56 78",
  address: "42 Rue du Faubourg Saint-Honoré, 75008 Paris, France",
  operatingHours: [
    { day: "Monday - Friday", hours: "09:00 AM - 07:00 PM" },
    { day: "Saturday", hours: "08:00 AM - 08:00 PM" },
    { day: "Sunday (Bridal Bookings Only)", hours: "06:00 AM - 04:00 PM" }
  ]
};

export const SERVICES: Service[] = [
  {
    id: "serv-royal-bridal",
    title: "Signature Royal Bridal Package",
    description: "The ultimate 360° luxury bridal look tailored to perfection. Perfectly optimized for heavy photography, 4K video, and all-day longevity. Includes long-wear luxury HD foundation, custom lash design, luxury skincare prep, and standard saree draping.",
    price: "€850",
    duration: "4.5 Hours",
    category: "bridal",
    image: "/images/tamil-bride.jpg",
    iconName: "Sparkles",
    features: [
      "Custom luxurious skin-therapy ritual and micro-infusion prep",
      "premium Airbrush or traditional High-Definition makeup finishes",
      "Signature high-symmetry brow sculpture and elite lash extensions",
      "Full traditional Saree Draping / Lehenga styling (pleating & pinning)",
      "Vogue-standard bridal jewelry setting and hair accessories styling",
      "Comes with a Luxury Bridal emergency retouch kit (lipstick, powder, pins)"
    ]
  },
  {
    id: "serv-tamil-bridal",
    title: "The Heritage Tamil Bride Elite",
    description: "A deep celebration of traditional Tamil wedding elegance. Specialist expertise in heavy silk Saree draping, multi-layered temple jewelry setting, and traditional jasmine hair styling (Jadai) integrated with modern light-weighted, skin-like makeup.",
    price: "€950",
    duration: "4 Hours",
    category: "bridal",
    image: "/images/royal-bridal.jpg",
    iconName: "Flower",
    features: [
      "24K Gold-infused luxury skin-prep for ultimate bridal glow",
      "Classic Kohl eye-definition and pristine matte red lips",
      "Expert silk Kanchipuram Saree pleating, securing, and hip-belt alignment",
      "Hair design including Jadai piece securing, floral placement and net styling",
      "Placement of Mathapathi, Kemp jewels, and nose studs",
      "Complimentary trial consultation and shade match"
    ]
  },
  {
    id: "serv-sinhalese-bridal",
    title: "The Empress Kandyan / Sinhala Bride",
    description: "Honoring the iconic Kandyan style with absolute precision. Complete specialized bridal styling including premium Nalalpata securing, Poruwa ceremony styling, and Kandyan osariya saree draping, paired with high-fashion glowing, fresh makeup.",
    price: "€950",
    duration: "4 Hours",
    category: "bridal",
    image: "/images/sinhalese-bride.jpg",
    iconName: "Crown",
    features: [
      "Luminous candlelit makeup design focusing on skin clarity",
      "Securing of traditional Sri Lankan bridal jeweled layers (Petmal Mala)",
      "Traditional Kandyan Osariya saree pleating & drape (Vogue technique)",
      "Precise hair updo with white flowers/jasmine styling",
      "Nalalpata forehead jewelry alignment and hair weaving prep",
      "On-site bridal retouches before the Poruwa ceremony begins"
    ]
  },
  {
    id: "serv-reception-glam",
    title: "Royal Reception & Evening Glam",
    description: "A high-drama editorial transition look for your luxury evening reception. Rich glitters, smokey eyes, and glass-skin contours that look breathtaking in moody evening lighting and banquet halls. Includes outfit second look drape.",
    price: "€450",
    duration: "2.5 Hours",
    category: "glam",
    image: "/images/reception-glam.jpg",
    iconName: "PartyPopper",
    features: [
      "Deep smokey eye or clean modern graphic liner with 3D diamond glitters",
      "Glass-skin finish with dimensional sculpting and highlighting",
      "Luxury custom mink-effect strip/individual lashes",
      "Modern gown or reception saree draping and secure pinning",
      "Hollywood waves or textured bridal bun hair upgrade"
    ]
  },
  {
    id: "serv-saree-hair",
    title: "Couture Saree Draping & Hair Updo",
    description: "For brides or special guest styling. Bring your premium sarees (Silk or chiffon) and let our expert staff pleat and drape them to absolute perfection with zero bunching. Complete with a stunning hairstyle.",
    price: "€250",
    duration: "1.5 Hours",
    category: "styling",
    image: "/images/saree-draping.jpg",
    iconName: "Scissors",
    features: [
      "Precision box pleating tailored to your height and body profile",
      "Premium safety-lock pins and stabilizing backing to keep silks from slipping",
      "Hairstyle choice: French twists, elegant sleek low buns, or luxury curls",
      "Maang tikka, flowers, and hair veil styling"
    ]
  },
  {
    id: "serv-photoshoot",
    title: "Editorial Fashion & Editorial Campaign",
    description: "Studio or location makeup and hair styling optimized for commercial camera setups, harsh flashes, and high-fashion spreads. Ideal for model portfolios, jewellery campaigns, and designer trunk shows.",
    price: "€500",
    duration: "3 Hours",
    category: "other",
    image: "/images/bridal-prep.jpg",
    iconName: "Camera",
    features: [
      "HD skin base with high flash-back resistance (zero gray undertones)",
      "Avant-garde or clean beauty direction based on mood boards",
      "Full photoshoot grooming and décolletage body-makeup coverage",
      "Continuous on-set standby touch-ups (Hourly add-on available)"
    ]
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: "port-1",
    title: "Luxury Tamil Bride in Crimson Kanchipuram",
    category: "tamil",
    image: "/images/tamil-bride.jpg",
    beforeImage: "/images/makeup-desk.jpg",
    brideName: "Priyanthi & Kumar",
    location: "Château de Chantilly, Paris",
    photographer: "George S. Photography"
  },
  {
    id: "port-2",
    title: "Royal Kandyan Sinhalese Bride in Champagne Gold",
    category: "sinhala",
    image: "/images/sinhalese-bride.jpg",
    beforeImage: "/images/makeup-desk.jpg",
    brideName: "Nimasha & Sanjaya",
    location: "Sainte-Marie Palace, Brussels",
    photographer: "Aura Cinematic Studio"
  },
  {
    id: "port-3",
    title: "Vogue India Traditional Jewelry Highlight",
    category: "bridal",
    image: "/images/royal-bridal.jpg",
    brideName: "Devi & Anand",
    location: "The Ritz Mansion, London",
    photographer: "Karan Johal Visuals"
  },
  {
    id: "port-4",
    title: "Editorial Christian Bride Soft-Glam",
    category: "christian",
    image: "/images/christian-bride.jpg",
    brideName: "Sharlene & Matthew",
    location: "Saint-Germain Chapel, Paris",
    photographer: "Vogue Wed France"
  },
  {
    id: "port-5",
    title: "Luxury Reception Smokey-Eye Look",
    category: "glam",
    image: "/images/reception-glam.jpg",
    brideName: "Yasodhara",
    location: "Villa d'Este, Lake Como",
    photographer: "Marco Bellini"
  },
  {
    id: "port-6",
    title: "Traditional Silk Saree & Jasmine Jadai styling",
    category: "engagement",
    image: "/images/saree-draping.jpg",
    brideName: "Meenachi",
    location: "The Westin Castle, Frankfurt",
    photographer: "South Asian Splendor"
  },
  {
    id: "port-7",
    title: "Sleek Contemporary Registry Bride Look",
    category: "glam",
    image: "/images/editorial.jpg",
    brideName: "Archana & Suresh",
    location: "Town Hall, Munich",
    photographer: "Lens & Lights Europe"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Priyanthi Sivarajah",
    role: "Tamil Bride - Paris, France",
    content: "Words cannot describe how thankful I am to Vivienne! I am a Tamil bride living in France and I was extremely worried about finding someone who understood both the complexity of traditional saree draping and the light, clean look I wanted for my makeup. She pleated my heavy silk saree so perfectly, it didn't move all night. My skin looked like absolute silk under the flashing lights and held up for 14 hours straight. She is the best choice in Europe!",
    rating: 5,
    image: "/images/tamil-bride.jpg",
    date: "April 12, 2026"
  },
  {
    id: "test-2",
    name: "Nimasha Abeyratne",
    role: "Sinhalese Bride - Frankfurt, Germany",
    content: "I booked Vivienne for my Kandyan ceremony in Germany. Finding an artist who can secure the Nalalpata correctly and do the classic Kandyan drape in Europe is almost impossible—until I met Vivienne. She is an absolute perfectionist. Her technique is so precise, and her calm energy on my morning was exactly what I needed. Every single relative complimented my makeup, saying it was luminous but never cakey.",
    rating: 5,
    image: "/images/sinhalese-bride.jpg",
    date: "May 02, 2026"
  },
  {
    id: "test-3",
    name: "Sharlene Tharmalingam",
    role: "Christian South Asian Bride - London, UK",
    content: "Vivienne created two completely distinct looks for me: a soft, radiant look for my church wedding, and a sensational high-fashion smokey-eye for my evening reception. She is incredibly professional, hygiene standards are stellar (each brush sanitize-spray, single-use spatulas, premium Dior cosmetics), and she has highly specialized knowledge of deeper South Asian skin tones and undertones. Absolutely recommend!",
    rating: 5,
    image: "/images/christian-bride.jpg",
    date: "March 20, 2026"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Do you travel across Europe for destination weddings?",
    answer: "Yes, absolutely! While our main premium studio is located in Paris, France, we regularly travel across Europe (including Germany, Belgium, Switzerland, Italy, the UK, and Austria) for bridal styling. Travel charges and overnight accommodation details are discussed transparently and included in our final quotation based on distance.",
    category: "booking"
  },
  {
    id: "faq-2",
    question: "Do you specialize in traditional saree draping and jewellry setting?",
    answer: "Yes, this is one of our key specializations! Vivienne has trained intensively with top saree structure artists, specializing in classic Tamil box pleating and traditional Kandyan/Sinhalese Osariya saree styling. We also align, pin, and securely bind your bridal jewelry (including heavy Mathapathi, Petmal Mala, Kemp ornaments, and veils) so you can dance and walk with 100% confidence.",
    category: "styling"
  },
  {
    id: "faq-3",
    question: "Which cosmetics and skin products do you use in your luxury studio?",
    answer: "We believe in using only top-tier luxury cosmetics that perform exceptionally under photography and last long. Our luxury kits feature premium brands including Dior Beauty, Charlotte Tilbury, Tom Ford, NARS, Chanel, Rare Beauty, and professional-grade skincare by Embryolisse and Estée Lauder. We also carry specialized palettes representing diverse skin tones and undertones.",
    category: "products"
  },
  {
    id: "faq-4",
    question: "How far in advance should I book my bridal makeup look?",
    answer: "Due to high demand for key South Asian auspicious wedding seasons (typically Spring, Summer, and early Autumn), we highly recommend booking your date 8 to 12 months in advance to guarantee availability. We only accept one premium bride per morning to ensure focused, elite service with zero rushing.",
    category: "booking"
  },
  {
    id: "faq-5",
    question: "Can I schedule a bridal trial session before my actual wedding date?",
    answer: "Absolutely! We highly recommend booking a bridal trial, which is held in our beautiful Paris studio. During the trial, we analyze your skin barrier, conduct custom shade-matching, and design your hair updo and drape style together. This ensures a relaxed, perfect execution on your wedding morning.",
    category: "trials"
  }
];

export const INSTAGRAM_POSTS = [
  {
    id: "ins-1",
    likes: "1.2K",
    comments: "42",
    image: "/images/makeup-desk.jpg",
    caption: "#BridalPrep behind the scenes. Luminous skin in progress ✨"
  },
  {
    id: "ins-2",
    likes: "948",
    comments: "18",
    image: "/images/bridal-prep.jpg",
    caption: "The makeup desk. Complete cleanliness, premium products, endless beauty files 💄"
  },
  {
    id: "ins-3",
    likes: "1.5K",
    comments: "56",
    image: "/images/jewelry-closeup.jpg",
    caption: "Stunning tradition. Beautiful red bridal silks and temple jewelry setting close-up ❤️"
  },
  {
    id: "ins-4",
    likes: "1.1K",
    comments: "30",
    image: "/images/reception-glam.jpg",
    caption: "#GoldenHour glow. Flawless transitions from ceremony to reception 👑"
  }
];
