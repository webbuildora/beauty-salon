export type ViewState = 'home' | 'about' | 'services' | 'portfolio' | 'testimonials' | 'contact';

export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  features: string[];
  category: 'bridal' | 'glam' | 'styling' | 'other';
  image: string;
  iconName: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'bridal' | 'tamil' | 'sinhala' | 'christian' | 'engagement' | 'glam';
  image: string;
  beforeImage?: string; // Standard before-after slider image
  brideName?: string;
  location?: string;
  photographer?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string; // e.g., "Tamil Bride - Paris", "Sinhala Bride - Frankfurt"
  content: string;
  rating: number;
  image: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  location: string;
  message: string;
  guestCount: string;
  sareeDrapingNeeded: boolean;
  hairStylingNeeded: boolean;
}
