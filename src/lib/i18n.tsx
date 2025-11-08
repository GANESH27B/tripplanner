'use client';

import React, { createContext, useContext, useState, useMemo } from 'react';

type Language = 'en' | 'hi';
type Translations = {
  [key: string]: { [lang in Language]: string };
};

const translations: Translations = {
  appTitle: {
    en: 'GoSmart Transit',
    hi: 'गोस्मार्ट ट्रांजिट',
  },
  busRoutes: {
    en: 'Bus Routes',
    hi: 'बस मार्ग',
  },
  itineraryPlanner: {
    en: 'Itinerary Planner',
    hi: 'यात्रा योजनाकार',
  },
  searchRoute: {
    en: 'Search by route name or number...',
    hi: 'मार्ग के नाम या नंबर से खोजें...',
  },
  planYourTrip: {
    en: 'Plan Your Trip with AI',
    hi: 'एआई के साथ अपनी यात्रा की योजना बनाएं',
  },
  destinationsPlaceholder: {
    en: 'e.g., Swargate, Deccan, Pune Station',
    hi: 'उदा., स्वारगेट, डेक्कन, पुणे स्टेशन',
  },
  generateItinerary: {
    en: 'Generate Itinerary',
    hi: 'यात्रा कार्यक्रम बनाएं',
  },
  generating: {
    en: 'Generating your smart itinerary...',
    hi: 'आपकी स्मार्ट यात्रा-कार्यक्रम बना रहा है...',
  },
  yourAIGeneratedItinerary: {
    en: 'Your AI-Generated Itinerary',
    hi: 'आपकी एआई-जनित यात्रा-कार्यक्रम',
  },
  errorGenerating: {
    en: 'Error Generating Itinerary',
    hi: 'यात्रा कार्यक्रम बनाने में त्रुटि',
  },
  pleaseTryAgain: {
    en: 'Something went wrong. Please try again later.',
    hi: 'कुछ गलत हो गया। कृपया बाद में पुन प्रयास करें।',
  },
  stops: {
    en: 'Stops',
    hi: 'स्टॉप',
  },
  nextStop: {
    en: 'Next Stop',
    hi: 'अगला स्टॉप'
  },
  route: {
    en: 'Route',
    hi: 'मार्ग'
  },
  searchBusStopNearMe: {
    en: 'Search for Bus Stop Near Me',
    hi: 'मेरे पास बस स्टॉप खोजें',
  },
  searchBusesBetweenTwoLocations: {
    en: 'Search For Buses Between Two Locations',
    hi: 'दो स्थानों के बीच बसें खोजें',
  },
  trackBusByReservation: {
    en: 'Track Bus By Reservation Service Number',
    hi: 'आरक्षण सेवा नंबर द्वारा बस ट्रैक करें',
  },
  trackBusByVehicle: {
    en: 'Track Bus By Vehicle Number',
    hi: 'वाहन संख्या द्वारा बस ट्रैक करें',
  },
  emergency: {
    en: 'Emergency',
    hi: 'आपातकाल',
  },
  myFavourites: {
    en: 'My Favourites',
    hi: 'मेरे पसंदीदा',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: keyof typeof translations) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: keyof typeof translations): string => {
    return translations[key]?.[language] || key;
  };

  const value = useMemo(() => ({ language, setLanguage, t }), [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};
