
'use client';

import { useState, createContext, useContext, useEffect } from 'react';

const translations = {
  en: {
    'app.title': 'GoSmart Transit',
    'app.description': 'Real-time bus tracking and AI-powered itinerary planning.',
    'header.title': 'GoSmart Transit',
    'header.trusted_by': 'Trusted by',
    'header.trusted_by_count': '5 Crore+ Indians',
    'header.live_tracking': 'Live Tracking',
    'header.offers': 'Offers',
    'header.track_ticket': 'Track Ticket',
    'header.need_help': 'Need Help?',
    'header.login_signup': 'Login/SignUp',
    'language': 'Language',
    'bus_routes.title': 'Bus Routes',
    'bus_routes.description': 'Select a route to see live bus locations',
    'bus_routes.search_placeholder': 'Search routes or stops...',
    'bus_routes.search_bus_placeholder': 'Search by route, stop, or bus #',
    'bus_routes.locating': 'Locating...',
    'bus_routes.route': 'Route',
    'bus_routes.buses': 'Buses',
    'itinerary_planner.title': 'AI Itinerary Planner',
    'itinerary_planner.description': 'Tell the AI where you want to go.',
    'itinerary_planner.placeholder': 'e.g., "Park to Museum"',
    'itinerary_planner.error': 'Sorry, I had trouble planning your trip. Please try again.',
    'map_view.next_stop': 'Next Stop',
    'map_view.eta': 'ETA',
    'tabs.bus_routes': 'Bus Routes',
    'tabs.itinerary_planner': 'AI Planner',
    'find_nearby': 'Find bus stops near me',
    'nearby_stops.title': 'Nearby Bus Stops',
    'homepage.main_title': 'Real-Time Bus Tracking & Smart Itinerary Planning',
    'homepage.subtitle': 'Your intelligent travel companion for city transit.',
    'homepage.offers_title': 'Bus Booking Discount Offers',
    'homepage.view_all': 'View All',
    'homepage.top_routes_title': 'Top Bus Routes',
    'homepage.top_routes_subtitle': 'Explore maps of major bus terminals across India.',
    'homepage.find_route_title': 'Find a Route',
    'homepage.from_placeholder': 'Leaving From',
    'homepage.to_placeholder': 'Going To',
    'homepage.find_bus_or_route_title': 'Find a Bus or Route',
    'homepage.from_placeholder_bus': 'From / Bus #',
    'homepage.search_button': 'Search',
    'homepage.geocode_error_from': 'Could not find location for "{from}"',
    'homepage.geocode_error_to': 'Could not find location for "{to}"',
    'homepage.geocoding_error': 'Geocoding error',
    'homepage.route_search_error': 'Please enter "From" & "To" locations, or a Bus # in the first field.',
    'homepage.copyright': '© {year} GoSmart Transit. All rights reserved.',
  },
  hi: {
    'app.title': 'गोस्मार्ट ट्रांजिट',
    'app.description': 'रीयल-टाइम बस ट्रैकिंग और एआई-संचालित यात्रा योजना।',
    'header.title': 'गोस्मार्ट ट्रांजिट',
    'header.trusted_by': 'द्वारा विश्वसनीय',
    'header.trusted_by_count': '5 करोड़+ भारतीय',
    'header.live_tracking': 'लाइव ट्रैकिंग',
    'header.offers': 'ऑफर',
    'header.track_ticket': 'टिकट ट्रैक करें',
    'header.need_help': 'मदद चाहिए?',
    'header.login_signup': 'लॉगिन/साइन अप',
    'language': 'भाषा',
    'bus_routes.title': 'बस मार्ग',
    'bus_routes.description': 'लाइव बस स्थान देखने के लिए एक मार्ग चुनें',
    'bus_routes.search_placeholder': 'मार्ग या स्टॉप खोजें...',
    'bus_routes.search_bus_placeholder': 'मार्ग, स्टॉप, या बस # द्वारा खोजें',
    'bus_routes.locating': 'पता लगाया जा रहा है...',
    'bus_routes.route': 'मार्ग',
    'bus_routes.buses': 'बसें',
    'itinerary_planner.title': 'एआई यात्रा योजनाकार',
    'itinerary_planner.description': 'एआई को बताएं कि आप कहां जाना चाहते हैं।',
    'itinerary_planner.placeholder': 'उदा., "पार्क से संग्रहालय"',
    'itinerary_planner.error': 'क्षमा करें, मुझे आपकी यात्रा की योजना बनाने में परेशानी हुई। कृपया पुनः प्रयास करें।',
    'map_view.next_stop': 'अगला पड़ाव',
    'map_view.eta': 'अनुमानित आगमन समय',
    'tabs.bus_routes': 'बस मार्ग',
    'tabs.itinerary_planner': 'एआई योजनाकार',
    'find_nearby': 'मेरे पास बस स्टॉप ढूंढें',
    'nearby_stops.title': 'आस-पास के बस स्टॉप',
    'homepage.main_title': 'रीयल-टाइम बस ट्रैकिंग और स्मार्ट यात्रा योजना',
    'homepage.subtitle': 'शहर पारगमन के लिए आपका बुद्धिमान यात्रा साथी।',
    'homepage.offers_title': 'बस बुकिंग छूट ऑफ़र',
    'homepage.view_all': 'सभी देखें',
    'homepage.top_routes_title': 'शीर्ष बस मार्ग',
    'homepage.top_routes_subtitle': 'पूरे भारत में प्रमुख बस टर्मिनलों के नक्शे देखें।',
    'homepage.find_route_title': 'एक मार्ग खोजें',
    'homepage.from_placeholder': 'कहाँ से',
    'homepage.to_placeholder': 'कहाँ तक',
    'homepage.find_bus_or_route_title': 'बस या मार्ग खोजें',
    'homepage.from_placeholder_bus': 'से / बस #',
    'homepage.search_button': 'खोजें',
    'homepage.geocode_error_from': '"{from}" के लिए स्थान नहीं मिल सका',
    'homepage.geocode_error_to': '"{to}" के लिए स्थान नहीं मिल सका',
    'homepage.geocoding_error': 'जियोकोडिंग त्रुटि',
    'homepage.route_search_error': 'कृपया "कहाँ से" और "कहाँ तक" स्थान दर्ज करें, या पहले फ़ील्ड में बस # दर्ज करें।',
    'homepage.copyright': '© {year} गोस्मार्ट ट्रांजिट। सर्वाधिकार सुरक्षित।',
  },
  ta: {
    'app.title': 'கோஸ்மார்ட் டிரான்சிட்',
    'app.description': 'நிகழ்நேர பஸ் கண்காணிப்பு மற்றும் AI-இயங்கும் பயணத்திட்டம்.',
    'header.title': 'கோஸ்மார்ட் டிரான்சிட்',
    'header.trusted_by': 'நம்பப்படுகிறது',
    'header.trusted_by_count': '5 கோடி+ இந்தியர்கள்',
    'header.live_tracking': 'நேரடி கண்காணிப்பு',
    'header.offers': 'சலுகைகள்',
    'header.track_ticket': 'டிக்கெட் கண்காணிக்க',
    'header.need_help': 'உதவி தேவையா?',
    'header.login_signup': 'உள்நுழை/பதிவு',
    'language': 'மொழி',
    'bus_routes.title': 'பஸ் ಮಾರ್ಗಗಳು',
    'bus_routes.description': 'நேரடி பஸ் இருப்பிடங்களைக் காண ஒரு வழியைத் தேர்ந்தெடுக்கவும்',
    'bus_routes.search_placeholder': 'வழிகள் அல்லது நிறுத்தங்களைத் தேடுங்கள்...',
    'bus_routes.search_bus_placeholder': 'பாதை, நிறுத்தம் அல்லது பஸ் # மூலம் தேடவும்',
    'bus_routes.locating': 'இருப்பிடத்தைக் கண்டறிகிறது...',
    'bus_routes.route': 'మార్గం',
    'bus_routes.buses': 'பேருந்துகள்',
    'itinerary_planner.title': 'AI பயணத்திட்ட அமைப்பாளர்',
    'itinerary_planner.description': 'நீங்கள் எங்கு செல்ல விரும்புகிறீர்கள் என்பதை AI இடம் சொல்லுங்கள்.',
    'itinerary_planner.placeholder': 'எ.கா., "பூங்காவிலிருந்து அருங்காட்சியகம் வரை"',
    'itinerary_planner.error': 'மன்னிக்கவும், உங்கள் பயணத்தைத் திட்டமிடுவதில் சிக்கல் ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.',
    'map_view.next_stop': 'அடுத்த நிறுத்தம்',
    'map_view.eta': 'வருகை நேரம்',
    'tabs.bus_routes': 'பஸ் ಮಾರ್ಗಗಳು',
    'tabs.itinerary_planner': 'AI திட்டமிடுபவர்',
    'find_nearby': 'அருகிலுள்ள பஸ் நிறுத்தங்களைக் கண்டறியவும்',
    'nearby_stops.title': 'அருகிலுள்ள பஸ் நிறுத்தங்கள்',
    'homepage.main_title': 'நிகழ்நேர பஸ் கண்காணிப்பு & ஸ்மார்ட் பயணத்திட்டம்',
    'homepage.subtitle': 'நகரப் பயணத்திற்கான உங்கள் அறிவார்ந்த பயணத் துணை.',
    'homepage.offers_title': 'பஸ் முன்பதிவு தள்ளுபடி சலுகைகள்',
    'homepage.view_all': 'அனைத்தையும் காட்டு',
    'homepage.top_routes_title': 'சிறந்த பஸ் வழிகள்',
    'homepage.top_routes_subtitle': 'இந்தியா முழுவதும் உள்ள முக்கிய பஸ் முனையங்களின் வரைபடங்களை ஆராயுங்கள்.',
    'homepage.find_route_title': 'ஒரு வழியைக் கண்டுபிடி',
    'homepage.from_placeholder': 'புறப்படும் இடம்',
    'homepage.to_placeholder': 'செல்லும் இடம்',
    'homepage.find_bus_or_route_title': 'ஒரு பஸ் அல்லது வழியைக் கண்டுபிடி',
    'homepage.from_placeholder_bus': 'இருந்து / பஸ் #',
    'homepage.search_button': 'தேடு',
    'homepage.geocode_error_from': '"{from}"க்கான இருப்பிடத்தைக் கண்டுபிடிக்க முடியவில்லை',
    'homepage.geocode_error_to': '"{to}"க்கான இருப்பிடத்தைக் கண்டுபிடிக்க முடியவில்லை',
    'homepage.geocoding_error': 'ஜியோகோடிங் பிழை',
    'homepage.route_search_error': '"இருந்து" & "செல்லும் இடம்" உள்ளிடவும், அல்லது முதல் புலத்தில் ஒரு பஸ் # ஐ உள்ளிடவும்.',
    'homepage.copyright': '© {year} கோஸ்மார்ட் டிரான்சிட். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
  },
  te: {
    'app.title': 'గోస్మార్ట్ ట్రాన్సిట్',
    'app.description': 'నిజ-సమయ బస్ ట్రాకింగ్ మరియు AI- ఆధారిత ప్రయాణ ప్రణాళిక.',
    'header.title': 'గోస్మార్ట్ ట్రాన్సిట్',
    'header.trusted_by': 'విశ్వసనీయమైనది',
    'header.trusted_by_count': '5 కోట్ల+ భారతీయులు',
    'header.live_tracking': 'లైవ్ ట్రాకింగ్',
    'header.offers': 'ఆఫర్లు',
    'header.track_ticket': 'టికెట్ ట్రాక్ చేయండి',
    'header.need_help': 'సహాయం కావాలా?',
    'header.login_signup': 'లాగిన్/సైన్అప్',
    'language': 'மொழி',
    'bus_routes.title': 'బస్సు మార్గాలు',
    'bus_routes.description': 'ప్రత్యక్ష బస్సు స్థానాలను చూడటానికి మార్గాన్ని ఎంచుకోండి',
    'bus_routes.search_placeholder': 'మార్గాలు లేదా స్టాప్‌లను శోధించండి...',
    'bus_routes.search_bus_placeholder': 'మార్గం, స్టాప్, లేదా బస్సు # ద్వారా శోధించండి',
    'bus_routes.locating': 'గుర్తిస్తోంది...',
    'bus_routes.route': 'మార్గం',
    'bus_routes.buses': 'బస్సులు',
    'itinerary_planner.title': 'AI ప్రయాణ ప్రణాళిక',
    'itinerary_planner.description': 'మీరు ఎక్కడికి వెళ్లాలనుకుంటున్నారో AIకి చెప్పండి.',
    'itinerary_planner.placeholder': 'ఉదా., "పార్క్ నుండి మ్యూజియం వరకు"',
    'itinerary_planner.error': 'క్షమించండి, మీ యాత్రను ప్లాన్ చేయడంలో నాకు సమస్య వచ్చింది. దయచేసి మళ్లీ ప్రయత్నించండి.',
    'map_view.next_stop': 'తదుపరి స్టాప్',
    'map_view.eta': 'ETA',
    'tabs.bus_routes': 'బస్సు మార్గాలు',
    'tabs.itinerary_planner': 'AI ప్లానర్',
    'find_nearby': 'నా దగ్గర బస్ స్టాప్‌లను కనుగొనండి',
    'nearby_stops.title': 'దగ్గరలోని బస్ స్టాప్‌లు',
    'homepage.main_title': 'రియల్-టైమ్ బస్ ట్రాకింగ్ & స్మార్ట్ ప్రయాణ ప్రణాళిక',
    'homepage.subtitle': 'నగర రవాణా కోసం మీ తెలివైన ప్రయాణ సహచరుడు.',
    'homepage.offers_title': 'బస్ బుకింగ్ డిస్కౌంట్ ఆఫర్‌లు',
    'homepage.view_all': 'అన్నీ చూడండి',
    'homepage.top_routes_title': 'టాప్ బస్ రూట్లు',
    'homepage.top_routes_subtitle': 'భారతదేశంలోని ప్రధాన బస్ టెర్మినల్స్ యొక్క మ్యాప్‌లను అన్వేషించండి.',
    'homepage.find_route_title': 'మార్గం కనుగొనండి',
    'homepage.from_placeholder': 'నుండి',
    'homepage.to_placeholder': 'వరకు',
    'homepage.find_bus_or_route_title': 'బస్సు లేదా మార్గాన్ని కనుగొనండి',
    'homepage.from_placeholder_bus': 'నుండి / బస్సు #',
    'homepage.search_button': 'వెతకండి',
    'homepage.geocode_error_from': '"{from}" కోసం స్థానం కనుగొనబడలేదు',
    'homepage.geocode_error_to': '"{to}" కోసం స్థానం కనుగొనబడలేదు',
    'homepage.geocoding_error': 'జియోకోడింగ్ లోపం',
    'homepage.route_search_error': 'దయచేసి "నుండి" & "వరకు" స్థానాలను నమోదు చేయండి, లేదా మొదటి ఫీల్డ్‌లో బస్సు #ని నమోదు చేయండి.',
    'homepage.copyright': '© {year} గోస్మార్ట్ ట్రాన్సిట్. అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.',
  },
};

type Language = 'en' | 'hi' | 'ta' | 'te';
type TranslationKey = keyof typeof translations.en;

type TranslationContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey, substitutions?: Record<string, string>) => string;
};

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // You can add logic here to get language from user preferences or browser settings
  }, []);

  const t = (key: TranslationKey, substitutions?: Record<string, string>) => {
    let translation = translations[language][key] || translations.en[key];
    if (substitutions) {
        Object.entries(substitutions).forEach(([subKey, subValue]) => {
            translation = translation.replace(`{${subKey}}`, subValue);
        })
    }
    return translation;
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

    