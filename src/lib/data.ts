import type { Package } from '@/types';

const packages: Package[] = [
  {
    id: 'kyoto-zen',
    name: 'Kyoto Zen Gardens & Temples',
    destination: 'Kyoto, Japan',
    price: 3200,
    duration: '7 Days',
    description:
      'Immerse yourself in the ancient culture and serene beauty of Kyoto. This journey takes you through tranquil zen gardens, magnificent temples, and the historic Gion district. Experience the heart of old Japan with a modern touch of luxury.',
    heroImage: 'kyoto-hero',
    galleryImages: ['kyoto-1', 'kyoto-2', 'kyoto-3'],
    fastFacts: {
      country: 'Japan',
      language: 'Japanese',
      currency: 'Japanese Yen (JPY)',
      bestTime: 'Mar-May, Sep-Nov',
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Kyoto',
        description:
          'Arrive at Kansai International Airport (KIX) and take a private transfer to your luxury hotel in central Kyoto. Settle in and enjoy a welcome dinner at a traditional Japanese restaurant.',
      },
      {
        day: 2,
        title: 'Temples of East Kyoto',
        description:
          'Visit the iconic Kiyomizu-dera Temple with its famous wooden stage. Stroll through the charming streets of Higashiyama District and end the day at Yasaka Shrine.',
      },
      {
        day: 3,
        title: 'Arashiyama Bamboo Grove',
        description:
          'Explore the ethereal Arashiyama Bamboo Grove. Visit the Tenryu-ji Temple, a UNESCO World Heritage site, and enjoy a relaxing boat ride on the Hozugawa River.',
      },
      {
        day: 4,
        title: 'Golden Pavilion & Zen Gardens',
        description:
          "Visit Kinkaku-ji (The Golden Pavilion), a stunning temple covered in gold leaf. Later, find your inner peace at the Ryōan-ji Temple's famous rock garden.",
      },
      {
        day: 5,
        title: 'Fushimi Inari & Sake Tasting',
        description:
          'Hike through the thousands of vibrant red torii gates at Fushimi Inari Shrine. In the afternoon, visit the Fushimi sake district for a tasting tour.',
      },
      {
        day: 6,
        title: 'Gion District & Geisha Culture',
        description:
          "Explore the historic Gion district, Kyoto's famous geisha district. Enjoy a traditional tea ceremony and perhaps catch a glimpse of a geiko or maiko. Farewell dinner with a cultural performance.",
      },
      {
        day: 7,
        title: 'Departure',
        description:
          'Enjoy a final Japanese breakfast before your private transfer to the airport for your departure.',
      },
    ],
    inclusions: [
      '6 nights in a luxury hotel',
      'Private airport transfers',
      'Daily breakfast and select meals',
      'Private guided tours',
      'All entrance fees',
      'Traditional tea ceremony',
    ],
    exclusions: [
      'International airfare',
      'Travel insurance',
      'Lunches and some dinners',
      'Personal expenses',
    ],
    tags: ['culture', 'history', 'zen', 'japan', 'temples'],
  },
  {
    id: 'amalfi-dreams',
    name: 'Amalfi Coast Dream',
    destination: 'Amalfi Coast, Italy',
    price: 4500,
    duration: '8 Days',
    description:
      'Live the "dolce vita" on the breathtaking Amalfi Coast. This romantic getaway features cliffside villages, azure waters, and world-class Italian cuisine. From the glamour of Positano to the history of Pompeii, experience the best of Southern Italy.',
    heroImage: 'amalfi-hero',
    galleryImages: ['amalfi-1', 'amalfi-2', 'amalfi-3'],
    fastFacts: {
      country: 'Italy',
      language: 'Italian',
      currency: 'Euro (EUR)',
      bestTime: 'Apr-Jun, Sep-Oct',
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Naples & Transfer to Positano',
        description:
          'Arrive at Naples Airport (NAP) and enjoy a scenic private transfer to your hotel in Positano. Enjoy the evening at your leisure, soaking in the stunning views.',
      },
      {
        day: 2,
        title: 'Exploring Positano',
        description:
          'Discover the charming, steep streets of Positano. Browse the chic boutiques, relax on the Spiaggia Grande beach, and enjoy a delicious seafood lunch by the sea.',
      },
      {
        day: 3,
        title: 'Island of Capri',
        description:
          'Take a private boat tour to the glamorous island of Capri. Visit the Blue Grotto, ride the chairlift to Monte Solaro for panoramic views, and explore the Piazzetta.',
      },
      {
        day: 4,
        title: 'Amalfi & Ravello',
        description:
          'Visit the historic town of Amalfi and its magnificent cathedral. Continue to the hilltop town of Ravello, known for its stunning gardens at Villa Rufolo and Villa Cimbrone.',
      },
      {
        day: 5,
        title: 'Pompeii & Wine Tasting',
        description:
          'Take a guided tour of the ancient Roman city of Pompeii, preserved by the eruption of Mount Vesuvius. Afterwards, enjoy a wine tasting and lunch at a vineyard on the slopes of the volcano.',
      },
      {
        day: 6,
        title: 'Cooking Class & Limoncello',
        description:
          "Learn the secrets of Italian cuisine with a hands-on cooking class. You'll also learn how to make the region's famous Limoncello liqueur.",
      },
      {
        day: 7,
        title: 'Path of the Gods Hike',
        description:
          'For the active traveler, hike a section of the famous "Path of the Gods" for unparalleled views of the coastline. Alternatively, enjoy a relaxing day at your hotel or exploring local villages.',
      },
      {
        day: 8,
        title: 'Departure',
        description:
          'Enjoy a final Italian breakfast and cappuccino before your private transfer to Naples for your departure.',
      },
    ],
    inclusions: [
      '7 nights in a luxury boutique hotel',
      'Private airport transfers',
      'Daily breakfast',
      'Private boat tour to Capri',
      'Guided tour of Pompeii',
      'Cooking class and wine tasting',
    ],
    exclusions: [
      'International airfare',
      'Travel insurance',
      'Most lunches and dinners',
      'City taxes',
      'Personal expenses',
    ],
    tags: ['romance', 'coast', 'italy', 'food', 'luxury'],
  },
  {
    id: 'santorini-escape',
    name: 'Santorini Sunset Escape',
    destination: 'Santorini, Greece',
    price: 3800,
    duration: '6 Days',
    description:
      "Witness the world's most famous sunsets on the volcanic island of Santorini. Stay in a luxurious cliffside villa, sail the caldera on a private catamaran, and explore ancient ruins. This is the ultimate Greek island escape.",
    heroImage: 'santorini-hero',
    galleryImages: ['santorini-1', 'santorini-2', 'santorini-3'],
    fastFacts: {
      country: 'Greece',
      language: 'Greek',
      currency: 'Euro (EUR)',
      bestTime: 'Apr-Jun, Sep-Oct',
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Santorini',
        description:
          'Arrive at Santorini (Thira) Airport (JTR) and be transferred to your stunning cave hotel in Oia. Watch your first legendary Santorini sunset from your private terrace.',
      },
      {
        day: 2,
        title: 'Exploring Oia',
        description:
          'Wander through the picturesque alleyways of Oia, with its white-washed buildings, blue-domed churches, and charming shops. Enjoy an afternoon of leisure.',
      },
      {
        day: 3,
        title: 'Caldera Catamaran Cruise',
        description:
          "Embark on a private catamaran cruise around the caldera. You'll sail past the volcano, swim in hot springs, snorkel in crystal-clear waters, and enjoy a delicious BBQ lunch on board.",
      },
      {
        day: 4,
        title: 'Ancient Akrotiri & Wineries',
        description:
          'Explore the remarkably preserved prehistoric settlement of Akrotiri, often called the "Minoan Pompeii". Later, tour some of Santorini\'s unique wineries and taste the local Assyrtiko wine.',
      },
      {
        day: 5,
        title: 'Fira & Southern Beaches',
        description:
          'Visit the bustling capital of Fira, perched on the edge of the caldera. In the afternoon, explore the unique volcanic sand beaches of the south, such as Perissa and the Red Beach.',
      },
      {
        day: 6,
        title: 'Departure',
        description:
          'Enjoy one last view of the caldera over breakfast before your transfer to the airport for your flight home.',
      },
    ],
    inclusions: [
      '5 nights in a luxury cave hotel with caldera view',
      'Private airport transfers',
      'Daily breakfast',
      'Private catamaran cruise with lunch',
      'Winery tour and tasting',
      'Guided tour of Akrotiri',
    ],
    exclusions: [
      'International airfare',
      'Travel insurance',
      'Lunches and dinners',
      'Personal expenses',
    ],
    tags: ['sunsets', 'greece', 'island', 'romance', 'luxury'],
  },
];

export function getPackages(): Package[] {
  return packages;
}

export function getPackageById(id: string): Package | undefined {
  return packages.find((p) => p.id === id);
}
