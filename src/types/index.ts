export type ItineraryItem = {
  day: number;
  title: string;
  description: string;
};

export type FastFacts = {
  country: string;
  language: string;
  currency: string;
  bestTime: string;
};

export type Package = {
  id: string;
  name: string;
  destination: string;
  price: number;
  duration: string;
  description: string;
  heroImage: string;
  galleryImages: string[];
  itinerary: ItineraryItem[];
  inclusions: string[];
  exclusions: string[];
  tags: string[];
  fastFacts: FastFacts;
};
