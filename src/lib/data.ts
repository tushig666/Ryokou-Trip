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
  {
    id: 'serengeti-safari',
    name: 'Serengeti Safari Adventure',
    destination: 'Serengeti, Tanzania',
    price: 5500,
    duration: '10 Days',
    description:
      'Embark on a once-in-a-lifetime journey through the vast plains of the Serengeti. Witness the Great Migration, spot the "Big Five," and stay in luxurious safari lodges under the African stars.',
    heroImage: 'serengeti-hero',
    galleryImages: ['serengeti-1', 'serengeti-2', 'serengeti-3'],
    fastFacts: {
      country: 'Tanzania',
      language: 'Swahili, English',
      currency: 'Tanzanian Shilling (TZS)',
      bestTime: 'Jun-Oct (Dry Season)',
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Arusha',
        description: 'Arrive at Kilimanjaro International Airport (JRO), transfer to your lodge in Arusha to relax and prepare for your safari.',
      },
      {
        day: 2,
        title: 'Tarangire National Park',
        description: 'Journey to Tarangire National Park, famous for its large elephant herds and baobab trees. Enjoy an afternoon game drive.',
      },
      {
        day: 3-5,
        title: 'Central Serengeti',
        description: 'Fly to the heart of the Serengeti. Spend three days exploring the Seronera Valley, a prime location for spotting big cats and resident wildlife.',
      },
      {
        day: 6,
        title: 'The Great Migration',
        description: 'Depending on the season, travel to the northern or southern plains to witness the spectacular Great Migration of wildebeest and zebra.',
      },
      {
        day: 7,
        title: 'Ngorongoro Crater',
        description: 'Descend into the Ngorongoro Crater, a UNESCO World Heritage site, for a full-day game drive in this unique, self-contained ecosystem.',
      },
      {
        day: 8,
        title: 'Maasai Village Visit',
        description: 'Visit a traditional Maasai village to learn about their culture and way of life. Enjoy a cultural exchange with the local community.',
      },
      {
        day: 9,
        title: 'Leisure and Relaxation',
        description: 'Enjoy a final day at your luxury safari lodge. Take a guided nature walk, relax by the pool, or simply enjoy the sounds of the African bush.',
      },
      {
        day: 10,
        title: 'Departure',
        description: 'After a final breakfast, transfer to the airstrip for your flight back to Arusha and your onward journey.',
      },
    ],
    inclusions: [
      '9 nights in luxury safari lodges and tented camps',
      'All internal flights and transfers',
      'All meals on safari',
      'Private 4x4 vehicle with expert guide',
      'All park fees and game drives',
      'Maasai village visit',
    ],
    exclusions: [
      'International airfare',
      'Visa fees',
      'Gratuities for guides and staff',
      'Optional activities like hot air balloon rides',
    ],
    tags: ['safari', 'wildlife', 'africa', 'adventure', 'luxury'],
  },
  {
    id: 'patagonia-trek',
    name: 'Patagonia Peaks & Glaciers',
    destination: 'Patagonia, Chile & Argentina',
    price: 4800,
    duration: '12 Days',
    description: 'Challenge yourself with an epic trek through the dramatic landscapes of Patagonia. See the iconic granite towers of Torres del Paine, the massive Perito Moreno Glacier, and the rugged beauty of Mount Fitz Roy.',
    heroImage: 'patagonia-hero',
    galleryImages: ['patagonia-1', 'patagonia-2', 'patagonia-3'],
    fastFacts: {
      country: 'Chile & Argentina',
      language: 'Spanish',
      currency: 'Chilean Peso (CLP) & Argentine Peso (ARS)',
      bestTime: 'Nov-Mar (Summer)',
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Punta Arenas, Chile',
        description: 'Arrive in Punta Arenas and transfer to Puerto Natales, the gateway to Torres del Paine National Park. Settle into your hotel and attend a trek briefing.',
      },
      {
        day: 2,
        title: 'Torres del Paine: The "W" Trek Begins',
        description: 'Begin the famous "W" Trek. Hike to the base of the iconic granite towers (Las Torres) for one of the most breathtaking views in Patagonia.',
      },
      {
        day: 3,
        title: 'French Valley',
        description: 'Hike into the heart of the "W", the French Valley. You\'ll be surrounded by hanging glaciers and towering peaks.',
      },
      {
        day: 4,
        title: 'Grey Glacier',
        description: 'Hike to the stunning Grey Glacier viewpoint. Witness massive icebergs calving from the glacier into the lake below.',
      },
      {
        day: 5,
        title: 'Cross to Argentina: El Calafate',
        description: 'Cross the border into Argentina and travel to El Calafate, a town on the shore of Lago Argentino.',
      },
      {
        day: 6,
        title: 'Perito Moreno Glacier',
        description: 'Experience the awe-inspiring Perito Moreno Glacier. Walk the boardwalks and watch as huge chunks of ice crash into the lake.',
      },
      {
        day: 7,
        title: 'El Chaltén & Fitz Roy',
        description: 'Travel to El Chaltén, Argentina\'s trekking capital. Enjoy views of the iconic Mount Fitz Roy massif on arrival.',
      },
      {
        day: 8-9,
        title: 'Laguna de los Tres & Cerro Torre',
        description: 'Spend two days hiking some of the most famous trails in the world to Laguna de los Tres (at the base of Fitz Roy) and Laguna Torre.',
      },
      {
        day: 10,
        title: 'Rest and Exploration',
        description: 'Enjoy a well-deserved rest day in El Chaltén. Explore the town, visit a local brewery, or take a shorter hike.',
      },
      {
        day: 11,
        title: 'Return to El Calafate',
        description: 'Travel back to El Calafate for a farewell dinner celebrating the completion of your epic Patagonian adventure.',
      },
      {
        day: 12,
        title: 'Departure',
        description: 'Transfer to El Calafate Airport (FTE) for your departure.',
      },
    ],
    inclusions: [
      '11 nights in hotels and mountain lodges ("refugios")',
      'All ground transportation and transfers',
      'Most meals during treks',
      'Expert bilingual trekking guides',
      'National Park entrance fees',
      'Perito Moreno Glacier tour',
    ],
    exclusions: [
      'International and domestic airfare',
      'Some meals in towns',
      'Trekking gear rental',
      'Gratuities',
    ],
    tags: ['hiking', 'adventure', 'nature', 'mountains', 'glaciers'],
  },
  {
    id: 'tokyo-neon',
    name: 'Tokyo: Neon & Tradition',
    destination: 'Tokyo, Japan',
    price: 3500,
    duration: '8 Days',
    description: 'Dive into the dazzling megacity of Tokyo, a place where ancient traditions collide with futuristic technology. Explore vibrant neighborhoods, savor world-class cuisine, and discover the serene temples hidden amongst the skyscrapers.',
    heroImage: 'tokyo-hero',
    galleryImages: ['tokyo-1', 'tokyo-2', 'tokyo-3'],
    fastFacts: {
      country: 'Japan',
      language: 'Japanese',
      currency: 'Japanese Yen (JPY)',
      bestTime: 'Mar-May, Sep-Nov',
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Tokyo',
        description: 'Arrive at Narita (NRT) or Haneda (HND) airport and take a seamless transfer to your hotel in the bustling Shinjuku district.',
      },
      {
        day: 2,
        title: 'Shibuya Crossing & Harajuku',
        description: 'Witness the iconic Shibuya Crossing, the world\'s busiest intersection. Then, dive into the colorful youth culture and street fashion of Harajuku.',
      },
      {
        day: 3,
        title: 'Tradition in Asakusa & Ueno',
        description: 'Step back in time at Senso-ji, Tokyo\'s oldest temple. Explore the traditional shops of Nakamise-dori and visit the museums of Ueno Park.',
      },
      {
        day: 4,
        title: 'Tsukiji Market & Imperial Palace',
        description: 'Start your day with the freshest sushi at the outer Tsukiji Fish Market. Later, visit the East Garden of the Imperial Palace, the home of the Emperor.',
      },
      {
        day: 5,
        title: 'Digital Art & TeamLab Borderless',
        description: 'Immerse yourself in the groundbreaking digital art of the teamLab Borderless museum, a world of interactive light and color.',
      },
      {
        day: 6,
        title: 'Day Trip to Hakone',
        description: 'Take a day trip to the beautiful mountain resort of Hakone. Enjoy views of Mount Fuji (weather permitting), ride the Hakone Ropeway, and cruise on Lake Ashi.',
      },
      {
        day: 7,
        title: 'Shinjuku Skyscraper Views & Golden Gai',
        description: 'Ascend the Tokyo Metropolitan Government Building for panoramic city views. In the evening, explore the tiny, atmospheric bars of Shinjuku Golden Gai.',
      },
      {
        day: 8,
        title: 'Departure',
        description: 'Enjoy a final morning in Tokyo for last-minute souvenir shopping before heading to the airport for your departure.',
      },
    ],
    inclusions: [
      '7 nights in a modern, centrally-located hotel',
      'Airport transfers',
      'Daily breakfast',
      'Pasmo/Suica card for public transport',
      'Entrance to teamLab Borderless',
      'Hakone Free Pass for day trip',
    ],
    exclusions: [
      'International airfare',
      'Most lunches and dinners',
      'Optional guided tours',
      'Personal expenses',
    ],
    tags: ['city', 'culture', 'japan', 'food', 'modern'],
  },
];

export function getPackages(): Package[] {
  return packages;
}

export function getPackageById(id: string): Package | undefined {
  return packages.find((p) => p.id === id);
}
