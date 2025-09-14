
export const translations = {
  en: {
    'Packages': 'Packages',
    'Flights': 'Flights',
    'Hotels': 'Hotels',
    'Recommendations': 'Recommendations',
    'Unforgettable Journeys, Crafted for You': 'Unforgettable Journeys, Crafted for You',
    'Sign In': 'Sign In',
    'Contact Us': 'Contact Us',
  },
  ja: {
    'Packages': 'パッケージ',
    'Flights': 'フライト',
    'Hotels': 'ホテル',
    'Recommendations': 'おすすめ',
    'Unforgettable Journeys, Crafted for You': '忘れられない、あなたのために作られた旅',
    'Sign In': 'サインイン',
    'Contact Us': 'お問い合わせ',
  },
  mn: {
    'Packages': 'Багцууд',
    'Flights': 'Нислэгүүд',
    'Hotels': 'Зочид буудлууд',
    'Recommendations': 'Зөвлөмж',
    'Unforgettable Journeys, Crafted for You': 'Зөвхөн танд зориулсан мартагдашгүй аялал',
    'Sign In': 'Нэвтрэх',
    'Contact Us': 'Холбоо барих',
  },
  zh: {
    'Packages': '套餐',
    'Flights': '航班',
    'Hotels': '酒店',
    'Recommendations': '推荐',
    'Unforgettable Journeys, Crafted for You': '为您精心打造难忘的旅程',
    'Sign In': '登录',
    'Contact Us': '联系我们',
  },
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations['en'];
