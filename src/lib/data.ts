
import type { Package } from '@/types';
import type { TranslationKey, translations } from './translations';

type TranslationFunction = (key: TranslationKey) => string;

const packagesData = [
  {
    id: 'kyoto-zen',
    price: 3200,
    duration: '7 Days',
    heroImage: 'kyoto-hero',
    galleryImages: ['kyoto-1', 'kyoto-2', 'kyoto-3'],
    tags: ['culture', 'history', 'zen', 'japan', 'temples'],
  },
  {
    id: 'amalfi-dreams',
    price: 4500,
    duration: '8 Days',
    heroImage: 'amalfi-hero',
    galleryImages: ['amalfi-1', 'amalfi-2', 'amalfi-3'],
    tags: ['romance', 'coast', 'italy', 'food', 'luxury'],
  },
  {
    id: 'santorini-escape',
    price: 3800,
    duration: '6 Days',
    heroImage: 'santorini-hero',
    galleryImages: ['santorini-1', 'santorini-2', 'santorini-3'],
    tags: ['sunsets', 'greece', 'island', 'romance', 'luxury'],
  },
  {
    id: 'serengeti-safari',
    price: 5500,
    duration: '10 Days',
    heroImage: 'serengeti-hero',
    galleryImages: ['serengeti-1', 'serengeti-2', 'serengeti-3'],
    tags: ['safari', 'wildlife', 'africa', 'adventure', 'luxury'],
  },
  {
    id: 'patagonia-trek',
    price: 4800,
    duration: '12 Days',
    heroImage: 'patagonia-hero',
    galleryImages: ['patagonia-1', 'patagonia-2', 'patagonia-3'],
    tags: ['hiking', 'adventure', 'nature', 'mountains', 'glaciers'],
  },
  {
    id: 'tokyo-neon',
    price: 3500,
    duration: '8 Days',
    heroImage: 'tokyo-hero',
    galleryImages: ['tokyo-1', 'tokyo-2', 'tokyo-3'],
    tags: ['city', 'culture', 'japan', 'food', 'modern'],
  },
];

const getTranslatedPackageData = (t: TranslationFunction, id: string) => {
  const translationsMap: Record<string, Record<string, TranslationKey>> = {
    'kyoto-zen': {
      name: 'pkg_kyoto_name',
      destination: 'pkg_kyoto_destination',
      description: 'pkg_kyoto_description',
      itinerary_1_title: 'pkg_kyoto_itinerary_1_title',
      itinerary_1_description: 'pkg_kyoto_itinerary_1_description',
      itinerary_2_title: 'pkg_kyoto_itinerary_2_title',
      itinerary_2_description: 'pkg_kyoto_itinerary_2_description',
      itinerary_3_title: 'pkg_kyoto_itinerary_3_title',
      itinerary_3_description: 'pkg_kyoto_itinerary_3_description',
      itinerary_4_title: 'pkg_kyoto_it_4_title',
      itinerary_4_description: 'pkg_kyoto_it_4_description',
      itinerary_5_title: 'pkg_kyoto_it_5_title',
      itinerary_5_description: 'pkg_kyoto_it_5_description',
      itinerary_6_title: 'pkg_kyoto_it_6_title',
      itinerary_6_description: 'pkg_kyoto_it_6_description',
      itinerary_7_title: 'pkg_kyoto_it_7_title',
      itinerary_7_description: 'pkg_kyoto_it_7_description',
      inclusion_1: 'pkg_kyoto_inclusion_1',
      inclusion_2: 'pkg_kyoto_inclusion_2',
      inclusion_3: 'pkg_kyoto_inclusion_3',
      inclusion_4: 'pkg_kyoto_inclusion_4',
      inclusion_5: 'pkg_kyoto_inclusion_5',
      inclusion_6: 'pkg_kyoto_inclusion_6',
      exclusion_1: 'pkg_kyoto_exclusion_1',
      exclusion_2: 'pkg_kyoto_exclusion_2',
      exclusion_3: 'pkg_kyoto_exclusion_3',
      exclusion_4: 'pkg_kyoto_exclusion_4',
      fast_fact_country: 'pkg_kyoto_ff_country',
      fast_fact_language: 'pkg_kyoto_ff_language',
      fast_fact_currency: 'pkg_kyoto_ff_currency',
      fast_fact_best_time: 'pkg_kyoto_ff_best_time',
    },
    'amalfi-dreams': {
      name: 'pkg_amalfi_name',
      destination: 'pkg_amalfi_destination',
      description: 'pkg_amalfi_description',
      itinerary_1_title: 'pkg_amalfi_itinerary_1_title',
      itinerary_1_description: 'pkg_amalfi_itinerary_1_description',
      itinerary_2_title: 'pkg_amalfi_itinerary_2_title',
      itinerary_2_description: 'pkg_amalfi_itinerary_2_description',
      itinerary_3_title: 'pkg_amalfi_itinerary_3_title',
      itinerary_3_description: 'pkg_amalfi_itinerary_3_description',
      itinerary_4_title: 'pkg_amalfi_itinerary_4_title',
      itinerary_4_description: 'pkg_amalfi_itinerary_4_description',
      itinerary_5_title: 'pkg_amalfi_itinerary_5_title',
      itinerary_5_description: 'pkg_amalfi_itinerary_5_description',
      itinerary_6_title: 'pkg_amalfi_itinerary_6_title',
      itinerary_6_description: 'pkg_amalfi_itinerary_6_description',
      itinerary_7_title: 'pkg_amalfi_itinerary_7_title',
      itinerary_7_description: 'pkg_amalfi_itinerary_7_description',
      itinerary_8_title: 'pkg_amalfi_itinerary_8_title',
      itinerary_8_description: 'pkg_amalfi_itinerary_8_description',
      inclusion_1: 'pkg_amalfi_inclusion_1',
      inclusion_2: 'pkg_amalfi_inclusion_2',
      inclusion_3: 'pkg_amalfi_inclusion_3',
      inclusion_4: 'pkg_amalfi_inclusion_4',
      inclusion_5: 'pkg_amalfi_inclusion_5',
      inclusion_6: 'pkg_amalfi_inclusion_6',
      exclusion_1: 'pkg_amalfi_exclusion_1',
      exclusion_2: 'pkg_amalfi_exclusion_2',
      exclusion_3: 'pkg_amalfi_exclusion_3',
      exclusion_4: 'pkg_amalfi_exclusion_4',
      exclusion_5: 'pkg_amalfi_exclusion_5',
      fast_fact_country: 'pkg_amalfi_ff_country',
      fast_fact_language: 'pkg_amalfi_ff_language',
      fast_fact_currency: 'pkg_amalfi_ff_currency',
      fast_fact_best_time: 'pkg_amalfi_ff_best_time',
    },
    'santorini-escape': {
      name: 'pkg_santorini_name',
      destination: 'pkg_santorini_destination',
      description: 'pkg_santorini_description',
      itinerary_1_title: 'pkg_santorini_itinerary_1_title',
      itinerary_1_description: 'pkg_santorini_itinerary_1_description',
      itinerary_2_title: 'pkg_santorini_itinerary_2_title',
      itinerary_2_description: 'pkg_santorini_itinerary_2_description',
      itinerary_3_title: 'pkg_santorini_itinerary_3_title',
      itinerary_3_description: 'pkg_santorini_itinerary_3_description',
      itinerary_4_title: 'pkg_santorini_itinerary_4_title',
      itinerary_4_description: 'pkg_santorini_itinerary_4_description',
      itinerary_5_title: 'pkg_santorini_itinerary_5_title',
      itinerary_5_description: 'pkg_santorini_itinerary_5_description',
      itinerary_6_title: 'pkg_santorini_itinerary_6_title',
      itinerary_6_description: 'pkg_santorini_itinerary_6_description',
      inclusion_1: 'pkg_santorini_inclusion_1',
      inclusion_2: 'pkg_santorini_inclusion_2',
      inclusion_3: 'pkg_santorini_inclusion_3',
      inclusion_4: 'pkg_santorini_inclusion_4',
      inclusion_5: 'pkg_santorini_inclusion_5',
      inclusion_6: 'pkg_santorini_inclusion_6',
      exclusion_1: 'pkg_santorini_exclusion_1',
      exclusion_2: 'pkg_santorini_exclusion_2',
      exclusion_3: 'pkg_santorini_exclusion_3',
      exclusion_4: 'pkg_santorini_exclusion_4',
      fast_fact_country: 'pkg_santorini_ff_country',
      fast_fact_language: 'pkg_santorini_ff_language',
      fast_fact_currency: 'pkg_santorini_ff_currency',
      fast_fact_best_time: 'pkg_santorini_ff_best_time',
    },
    'serengeti-safari': {
      name: 'pkg_serengeti_name',
      destination: 'pkg_serengeti_destination',
      description: 'pkg_serengeti_description',
      itinerary_1_title: 'pkg_serengeti_itinerary_1_title',
      itinerary_1_description: 'pkg_serengeti_itinerary_1_description',
      itinerary_2_title: 'pkg_serengeti_itinerary_2_title',
      itinerary_2_description: 'pkg_serengeti_itinerary_2_description',
      itinerary_3_title: 'pkg_serengeti_itinerary_3_title',
      itinerary_3_description: 'pkg_serengeti_itinerary_3_description',
      itinerary_4_title: 'pkg_serengeti_itinerary_4_title',
      itinerary_4_description: 'pkg_serengeti_itinerary_4_description',
      itinerary_5_title: 'pkg_serengeti_itinerary_5_title',
      itinerary_5_description: 'pkg_serengeti_itinerary_5_description',
      itinerary_6_title: 'pkg_serengeti_itinerary_6_title',
      itinerary_6_description: 'pkg_serengeti_itinerary_6_description',
      itinerary_7_title: 'pkg_serengeti_itinerary_7_title',
      itinerary_7_description: 'pkg_serengeti_itinerary_7_description',
      itinerary_8_title: 'pkg_serengeti_itinerary_8_title',
      itinerary_8_description: 'pkg_serengeti_itinerary_8_description',
      inclusion_1: 'pkg_serengeti_inclusion_1',
      inclusion_2: 'pkg_serengeti_inclusion_2',
      inclusion_3: 'pkg_serengeti_inclusion_3',
      inclusion_4: 'pkg_serengeti_inclusion_4',
      inclusion_5: 'pkg_serengeti_inclusion_5',
      inclusion_6: 'pkg_serengeti_inclusion_6',
      exclusion_1: 'pkg_serengeti_exclusion_1',
      exclusion_2: 'pkg_serengeti_exclusion_2',
      exclusion_3: 'pkg_serengeti_exclusion_3',
      exclusion_4: 'pkg_serengeti_exclusion_4',
      fast_fact_country: 'pkg_serengeti_ff_country',
      fast_fact_language: 'pkg_serengeti_ff_language',
      fast_fact_currency: 'pkg_serengeti_ff_currency',
      fast_fact_best_time: 'pkg_serengeti_ff_best_time',
    },
    'patagonia-trek': {
      name: 'pkg_patagonia_name',
      destination: 'pkg_patagonia_destination',
      description: 'pkg_patagonia_description',
      itinerary_1_title: 'pkg_patagonia_itinerary_1_title',
      itinerary_1_description: 'pkg_patagonia_itinerary_1_description',
      itinerary_2_title: 'pkg_patagonia_itinerary_2_title',
      itinerary_2_description: 'pkg_patagonia_itinerary_2_description',
      itinerary_3_title: 'pkg_patagonia_itinerary_3_title',
      itinerary_3_description: 'pkg_patagonia_itinerary_3_description',
      itinerary_4_title: 'pkg_patagonia_itinerary_4_title',
      itinerary_4_description: 'pkg_patagonia_itinerary_4_description',
      itinerary_5_title: 'pkg_patagonia_itinerary_5_title',
      itinerary_5_description: 'pkg_patagonia_itinerary_5_description',
      itinerary_6_title: 'pkg_patagonia_itinerary_6_title',
      itinerary_6_description: 'pkg_patagonia_itinerary_6_description',
      itinerary_7_title: 'pkg_patagonia_itinerary_7_title',
      itinerary_7_description: 'pkg_patagonia_itinerary_7_description',
      itinerary_8_title: 'pkg_patagonia_itinerary_8_title',
      itinerary_8_description: 'pkg_patagonia_itinerary_8_description',
      itinerary_9_title: 'pkg_patagonia_itinerary_9_title',
      itinerary_9_description: 'pkg_patagonia_itinerary_9_description',
      itinerary_10_title: 'pkg_patagonia_itinerary_10_title',
      itinerary_10_description: 'pkg_patagonia_itinerary_10_description',
      itinerary_11_title: 'pkg_patagonia_itinerary_11_title',
      itinerary_11_description: 'pkg_patagonia_itinerary_11_description',
      itinerary_12_title: 'pkg_patagonia_itinerary_12_title',
      itinerary_12_description: 'pkg_patagonia_itinerary_12_description',
      inclusion_1: 'pkg_patagonia_inclusion_1',
      inclusion_2: 'pkg_patagonia_inclusion_2',
      inclusion_3: 'pkg_patagonia_inclusion_3',
      inclusion_4: 'pkg_patagonia_inclusion_4',
      inclusion_5: 'pkg_patagonia_inclusion_5',
      inclusion_6: 'pkg_patagonia_inclusion_6',
      exclusion_1: 'pkg_patagonia_exclusion_1',
      exclusion_2: 'pkg_patagonia_exclusion_2',
      exclusion_3: 'pkg_patagonia_exclusion_3',
      exclusion_4: 'pkg_patagonia_exclusion_4',
      fast_fact_country: 'pkg_patagonia_ff_country',
      fast_fact_language: 'pkg_patagonia_ff_language',
      fast_fact_currency: 'pkg_patagonia_ff_currency',
      fast_fact_best_time: 'pkg_patagonia_ff_best_time',
    },
    'tokyo-neon': {
      name: 'pkg_tokyo_name',
      destination: 'pkg_tokyo_destination',
      description: 'pkg_tokyo_description',
      itinerary_1_title: 'pkg_tokyo_itinerary_1_title',
      itinerary_1_description: 'pkg_tokyo_itinerary_1_description',
      itinerary_2_title: 'pkg_tokyo_itinerary_2_title',
      itinerary_2_description: 'pkg_tokyo_itinerary_2_description',
      itinerary_3_title: 'pkg_tokyo_itinerary_3_title',
      itinerary_3_description: 'pkg_tokyo_itinerary_3_description',
      itinerary_4_title: 'pkg_tokyo_itinerary_4_title',
      itinerary_4_description: 'pkg_tokyo_itinerary_4_description',
      itinerary_5_title: 'pkg_tokyo_itinerary_5_title',
      itinerary_5_description: 'pkg_tokyo_itinerary_5_description',
      itinerary_6_title: 'pkg_tokyo_itinerary_6_title',
      itinerary_6_description: 'pkg_tokyo_itinerary_6_description',
      itinerary_7_title: 'pkg_tokyo_itinerary_7_title',
      itinerary_7_description: 'pkg_tokyo_itinerary_7_description',
      itinerary_8_title: 'pkg_tokyo_itinerary_8_title',
      itinerary_8_description: 'pkg_tokyo_itinerary_8_description',
      inclusion_1: 'pkg_tokyo_inclusion_1',
      inclusion_2: 'pkg_tokyo_inclusion_2',
      inclusion_3: 'pkg_tokyo_inclusion_3',
      inclusion_4: 'pkg_tokyo_inclusion_4',
      inclusion_5: 'pkg_tokyo_inclusion_5',
      inclusion_6: 'pkg_tokyo_inclusion_6',
      exclusion_1: 'pkg_tokyo_exclusion_1',
      exclusion_2: 'pkg_tokyo_exclusion_2',
      exclusion_3: 'pkg_tokyo_exclusion_3',
      exclusion_4: 'pkg_tokyo_exclusion_4',
      fast_fact_country: 'pkg_tokyo_ff_country',
      fast_fact_language: 'pkg_tokyo_ff_language',
      fast_fact_currency: 'pkg_tokyo_ff_currency',
      fast_fact_best_time: 'pkg_tokyo_ff_best_time',
    },
  };

  const packageKeys = translationsMap[id];
  if (!packageKeys) {
    return null;
  }

  const itinerary = [];
  let i = 1;
  while (packageKeys[`itinerary_${i}_title`]) {
    itinerary.push({
      day: i,
      title: t(packageKeys[`itinerary_${i}_title`]),
      description: t(packageKeys[`itinerary_${i}_description`]),
    });
    i++;
  }

  const inclusions = [];
  i = 1;
  while (packageKeys[`inclusion_${i}`]) {
    inclusions.push(t(packageKeys[`inclusion_${i}`]));
    i++;
  }

  const exclusions = [];
  i = 1;
  while (packageKeys[`exclusion_${i}`]) {
    exclusions.push(t(packageKeys[`exclusion_${i}`]));
    i++;
  }

  return {
    name: t(packageKeys['name']),
    destination: t(packageKeys['destination']),
    description: t(packageKeys['description']),
    itinerary,
    inclusions,
    exclusions,
    fastFacts: {
      country: t(packageKeys['fast_fact_country']),
      language: t(packageKeys['fast_fact_language']),
      currency: t(packageKeys['fast_fact_currency']),
      bestTime: t(packageKeys['fast_fact_best_time']),
    },
  };
};

export function getPackages(t: TranslationFunction): Package[] {
  return packagesData.map(pkg => {
    const translatedData = getTranslatedPackageData(t, pkg.id);
    return { ...pkg, ...translatedData } as Package;
  });
}

export function getPackageById(t: TranslationFunction, id: string): Package | undefined {
  const basePackage = packagesData.find(p => p.id === id);
  if (!basePackage) {
    return undefined;
  }
  const translatedData = getTranslatedPackageData(t, id);
  if (!translatedData) {
    return undefined;
  }
  return { ...basePackage, ...translatedData } as Package;
}
