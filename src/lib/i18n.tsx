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
};

type Language = 'en' | 'hi';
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
