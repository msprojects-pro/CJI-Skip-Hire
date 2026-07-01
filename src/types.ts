export interface SkipSize {
  id: string;
  name: string;
  capacity: string;
  equivalent: string;
  dimensions: string;
  description: string;
  image: string;
  suitableFor: string[];
  features: string[];
  bestValue?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "skips" | "vehicles" | "clearance";
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
}

export interface QuoteRequest {
  name: string;
  phone: string;
  email: string;
  area: string;
  skipSize: string;
  deliveryDate: string;
  duration: string;
  notes: string;
  type: "domestic" | "commercial";
}

export interface ContactMessage {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}
