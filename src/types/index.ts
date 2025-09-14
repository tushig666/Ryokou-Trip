
import { type TranslationKey } from "@/lib/translations";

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

export type Hotel = {
  id: string;
  name: TranslationKey;
  location: TranslationKey;
  price: number;
  rating: number;
  guests: TranslationKey;
  food: TranslationKey;
};

export type Flight = {
  airline: TranslationKey;
  from: TranslationKey;
  to: TranslationKey;
  price: number;
  duration: string;
};
