export type ItineraryItem = {
  day: number;
  title: string;
  description: string;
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
};
