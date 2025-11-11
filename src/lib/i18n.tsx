'use client';

import { useState, createContext, useContext, useEffect } from 'react';

const translations = {
  en: {
    'app.title': 'GoSmart Transit',
    'app.description': 'Real-time bus tracking and AI-powered itinerary planning.',
    'header.title': 'GoSmart Transit',
    'language': 'Language',
    'bus_routes.title': 'Bus Routes',
    'bus_routes.description': 'Select a route to see live bus locations',
    'itinerary_planner.title': 'AI Itinerary Planner',
    'itinerary_planner.placeholder': 'e.g., "Park to Museum"',
    'map_view.next_stop': 'Next Stop',
    'map_view.eta': 'ETA',
    'tabs.bus_routes': 'Bus Routes',
    'tabs.itinerary_planner': 'AI Planner',
    'find_nearby': 'Find bus stops near me',
    'nearby_stops.title': 'Nearby Bus Stops',

  },
  hi: {
    'app.title': 'गोस्मार्ट ट्रांजिट',
    'app.description': 'रीयल-टाइम बस ट्रैकिंग और एआई-संचालित यात्रा योजना।',
    'header.title': 'गोस्मार्ट ट्रांजिट',
    'language': 'भाषा',
    'bus_routes.title': 'बस मार्ग',
    'bus_routes.description': 'लाइव बस स्थान देखने के लिए एक मार्ग चुनें',
    'itinerary_planner.title': 'एआई यात्रा योजनाकार',
    'itinerary_planner.placeholder': 'उदा., "पार्क से संग्रहालय"',
    'map_view.next_stop': 'अगला पड़ाव',
    'map_view.eta': 'अनुमानित आगमन समय',
    'tabs.bus_routes': 'बस मार्ग',
    'tabs.itinerary_planner': 'एआई योजनाकार',
    'find_nearby': 'मेरे पास बस स्टॉप ढूंढें',
    'nearby_stops.title': 'आस-पास के बस स्टॉप',
  },
  ta: {
    'app.title': 'கோஸ்மார்ட் டிரான்சிட்',
    'app.description': 'நிகழ்நேர பஸ் கண்காணிப்பு மற்றும் AI-இயங்கும் பயணத்திட்டம்.',
    'header.title': 'கோஸ்மார்ட் டிரான்சிட்',
    'language': 'மொழி',
    'bus_routes.title': 'பஸ் ಮಾರ್ಗಗಳು',
    'bus_routes.description': 'நேரடி பஸ் இருப்பிடங்களைக் காண ஒரு வழியைத் தேர்ந்தெடுக்கவும்',
    'itinerary_planner.title': 'AI பயணத்திட்ட அமைப்பாளர்',
    'itinerary_planner.placeholder': 'எ.கா., "பூங்காவிலிருந்து அருங்காட்சியகம் வரை"',
    'map_view.next_stop': 'அடுத்த நிறுத்தம்',
    'map_view.eta': 'வருகை நேரம்',
    'tabs.bus_routes': 'பஸ் ಮಾರ್ಗಗಳು',
    'tabs.itinerary_planner': 'AI திட்டமிடுபவர்',
    'find_nearby': 'அருகிலுள்ள பஸ் நிறுத்தங்களைக் கண்டறியவும்',
    'nearby_stops.title': 'அருகிலுள்ள பஸ் நிறுத்தங்கள்',
  },
  te: {
    'app.title': 'గోస్మార్ట్ ట్రాన్సిట్',
    'app.description': 'నిజ-సమయ బస్ ట్రాకింగ్ మరియు AI- ఆధారిత ప్రయాణ ప్రణాళిక.',
    'header.title': 'గోస్మార్ట్ ట్రాన్సిట్',
    'language': 'மொழி',
    'bus_routes.title': 'బస్సు మార్గాలు',
    'bus_routes.description': 'ప్రత్యక్ష బస్సు స్థానాలను చూడటానికి మార్గాన్ని ఎంచుకోండి',
    'itinerary_planner.title': 'AI ప్రయాణ ప్రణాళిక',
    'itinerary_planner.placeholder': 'ఉదా., "పార్క్ నుండి మ్యూజియం వరకు"',
    'map_view.next_stop': 'తదుపరి స్టాప్',
    'map_view.eta': 'ETA',
    'tabs.bus_routes': 'బస్సు మార్గాలు',
    'tabs.itinerary_planner': 'AI ప్లానర్',
    'find_nearby': 'నా దగ్గర బస్ స్టాప్‌లను కనుగొనండి',
    'nearby_stops.title': 'దగ్గరలోని బస్ స్టాప్‌లు',
  },
};

type Language = 'en' | 'hi' | 'ta' | 'te';
type TranslationKey = keyof typeof translations.en;

type TranslationContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
};

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // You can add logic here to get language from user preferences or browser settings
  }, []);

  const t = (key: TranslationKey) => {
    return translations[language][key] || translations.en[key];
  };

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
}
