
'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRightLeft,
  ChevronRight,
  MapPin,
  LocateFixed,
  CircleDot,
  Loader2,
  Bus,
  Search,
  Ticket,
  Phone,
  Star,
  Sparkles,
  AlertTriangle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AppHeader from '@/components/app-header';
import {
  Map as GoogleMap,
  AdvancedMarker,
  useMap,
} from '@vis.gl/react-google-maps';
import { useEffect, useRef, useState } from 'react';
import { generateLocationSuggestions } from '@/ai/flows/location-suggestion-flow';
import { useDebounce } from '@/hooks/use-debounce';
import { useToast } from '@/hooks/use-toast';
import Directions from '@/components/directions';
import { useTranslation } from '@/lib/i18n';
import { useRouter } from 'next/navigation';
import { busData } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const INDIA_CENTER = { lat: 20.5937, lng: 78.9629 };

const locations = [
  {
    id: 'delhi',
    name: 'ISBT Kashmiri Gate, Delhi',
    position: { lat: 28.6667, lng: 77.2333 },
  },
  {
    id: 'mumbai',
    name: 'Dadar TT, Mumbai',
    position: { lat: 19.0176, lng: 72.8479 },
  },
  {
    id: 'bangalore',
    name: 'Majestic Bus Stand, Bangalore',
    position: { lat: 12.9767, lng: 77.5752 },
  },
  {
    id: 'chennai',
    name: 'CMBT, Chennai',
    position: { lat: 13.0643, lng: 80.1995 },
  },
  {
    id: 'kolkata',
    name: 'Esplanade Bus Stand, Kolkata',
    position: { lat: 22.5663, lng: 88.3533 },
  },
  { id: 'vijayawada', name: 'Vijayawada', position: { lat: 16.5062, lng: 80.6480 } },
];

// Custom hook to watch user's location
function useUserLocation() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (err) => {
          setError(err.message);
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0,
        }
      );

      return () => navigator.geolocation.clearWatch(watchId);
    } else {
       setError('Geolocation is not supported by your browser.');
    }
  }, []);

  return { location, error };
}

function LocationButton({ userLocation }: { userLocation: { lat: number; lng: number } | null }) {
  const map = useMap();
  const goToUserLocation = () => {
    if (userLocation && map) {
      map.panTo(userLocation);
      map.setZoom(12);
    }
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={goToUserLocation}
      className="absolute bottom-4 right-4 z-10 bg-white shadow-md"
      aria-label="Go to my location"
    >
      <LocateFixed className="h-5 w-5" />
    </Button>
  );
}

type RoutePoint = {
  id: string;
  name: string;
  position: { lat: number; lng: number };
};

const FeatureCard = ({ icon, title, onClick }: { icon: React.ReactNode; title: string, onClick?: () => void }) => (
  <Card 
    onClick={onClick}
    className="flex flex-col items-center justify-center p-6 text-center transition-transform hover:scale-105 hover:shadow-lg cursor-pointer"
    >
    <div className="mb-4 text-primary">{icon}</div>
    <p className="font-semibold text-foreground">{title}</p>
  </Card>
);


export default function Home() {
  const { t } = useTranslation();
  const { location: userLocation } = useUserLocation();
  const router = useRouter();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [routePoints, setRoutePoints] = useState<RoutePoint[]>([]);
  const [fromSuggestions, setFromSuggestions] = useState<string[]>([]);
  const [toSuggestions, setToSuggestions] = useState<string[]>([]);
  const [isFromSuggestionLoading, setIsFromSuggestionLoading] = useState(false);
  const [isToSuggestionLoading, setIsToSuggestionLoading] = useState(false);
  const [isRouteLoading, setIsRouteLoading] = useState(false);
  const { toast } = useToast();
  const [hasApiKey, setHasApiKey] = useState(true);

  useEffect(() => {
    setHasApiKey(!!process.env.NEXT_PUBLIC_GEMINI_API_KEY_CHECK);
  }, []);


  const getLocalSuggestions = (query: string) => {
    if (!query) return [];
    return locations.filter(loc => loc.name.toLowerCase().includes(query.toLowerCase())).map(loc => loc.name);
  }

  const debouncedFrom = useDebounce(from, 500);
  const debouncedTo = useDebounce(to, 500);

  useEffect(() => {
    if (debouncedFrom && hasApiKey) {
      const localSuggestions = getLocalSuggestions(debouncedFrom);
      setIsFromSuggestionLoading(true);
      generateLocationSuggestions({ query: debouncedFrom })
        .then(res => {
          const combined = [...localSuggestions, ...res.suggestions];
          const uniqueSuggestions = Array.from(new Set(combined));
          setFromSuggestions(uniqueSuggestions);
        })
        .catch(error => {
          console.error("Error fetching AI suggestions:", error);
          setFromSuggestions(localSuggestions); // fallback to local
        })
        .finally(() => setIsFromSuggestionLoading(false));
    } else {
      setFromSuggestions(getLocalSuggestions(debouncedFrom));
    }
  }, [debouncedFrom, hasApiKey]);

  useEffect(() => {
    if (debouncedTo && hasApiKey) {
      const localSuggestions = getLocalSuggestions(debouncedTo);
setIsToSuggestionLoading(true);
      generateLocationSuggestions({ query: debouncedTo })
        .then(res => {
           const combined = [...localSuggestions, ...res.suggestions];
          const uniqueSuggestions = Array.from(new Set(combined));
          setToSuggestions(uniqueSuggestions);
        })
        .catch(error => {
          console.error("Error fetching AI suggestions:", error);
          setToSuggestions(localSuggestions); // fallback to local
        })
        .finally(() => setIsToSuggestionLoading(false));
    } else {
      setToSuggestions(getLocalSuggestions(debouncedTo));
    }
  }, [debouncedTo, hasApiKey]);


  const getImage = (id: string) =>
    PlaceHolderImages.find((img) => img.id === id)?.imageUrl ||
    'https://placehold.co/600x400';
  
  const geocodeAddress = async (address: string): Promise<RoutePoint | null> => {
    // First, check local static locations
    const localLocation = locations.find(loc => loc.name.toLowerCase() === address.toLowerCase());
    if (localLocation) {
        return localLocation;
    }

    // If not in local, use Google's Geocoding API
    if (window.google && window.google.maps) {
        const geocoder = new window.google.maps.Geocoder();
        try {
            const geocodePromise = new Promise<{ results: google.maps.GeocoderResult[]; status: google.maps.GeocoderStatus }>((resolve) => {
              geocoder.geocode({ address: `${address}, India` }, (results, status) => {
                resolve({ results: results || [], status });
              });
            });
            const { results, status } = await geocodePromise;
            
            if (status === 'OK' && results[0]) {
                const { lat, lng } = results[0].geometry.location;
                return {
                    id: address.toLowerCase().replace(/ /g, '-'),
                    name: address,
                    position: { lat: lat(), lng: lng() }
                };
            }
        } catch (error) {
            console.error('Geocoding error:', error);
            toast({ variant: 'destructive', title: t('homepage.geocoding_error'), description: (error as Error).message });
        }
    }
    return null;
  };
  
  const handleRouteSearch = async () => {
    // Handle bus number search
    const foundBus = busData.buses.find(bus => bus.id.toLowerCase() === from.toLowerCase());
    if (foundBus) {
      const foundRoute = busData.routes.find(route => route.id === foundBus.routeId);
      if (foundRoute) {
        router.push(`/live-tracking?routeId=${foundRoute.id}&busId=${foundBus.id}`);
        return;
      }
    }
    
    if (!from || !to) {
        toast({ variant: 'destructive', title: t('homepage.route_search_error') });
        return;
    }
    
    setIsRouteLoading(true);
    setRoutePoints([]);
    setFromSuggestions([]);
    setToSuggestions([]);

    const points: RoutePoint[] = [];
    let fromPoint: RoutePoint | null = null;
    let toPoint: RoutePoint | null = null;
    
    fromPoint = await geocodeAddress(from);
    if (fromPoint) {
        points.push(fromPoint);
    } else {
        toast({ variant: 'destructive', title: t('homepage.geocode_error_from', {from}) });
    }

    toPoint = await geocodeAddress(to);
    if (toPoint) {
        points.push(toPoint);
    } else {
        toast({ variant: 'destructive', title: t('homepage.geocode_error_to', {to}) });
    }
    
    setRoutePoints(points);
    setIsRouteLoading(false);
  };


  const handleSuggestionClick = (setter: (val: string) => void, suggestion: string, suggestionSetter: (val: string[]) => void) => {
    setter(suggestion);
    suggestionSetter([]);
  }
  
  const handleFeatureClick = (feature: string) => {
    switch (feature) {
      case 'nearby':
        router.push('/live-tracking?action=findNearby');
        break;
      case 'reservation':
        router.push('/track-by-reservation');
        break;
      case 'vehicle':
        router.push('/track-by-vehicle');
        break;
      case 'emergency':
        router.push('/emergency');
        break;
      case 'favourites':
        router.push('/favourites');
        break;
      case 'ai-planner':
        router.push('/live-tracking?tab=itinerary-planner');
        break;
    }
  };


  return (
    <div className="flex min-h-screen w-full flex-col bg-slate-50">
      <AppHeader />
      <main className="flex-1">
        <section
          className="relative bg-cover bg-center bg-no-repeat py-20 text-white"
          style={{ backgroundImage: `url(${getImage('hero-background')})` }}
        >
          <div className="absolute inset-0 bg-blue-800/30"></div>
          <div className="container relative z-10 mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold text-white drop-shadow-md">{t('homepage.main_title')}</h1>
            <p className="mt-2 text-lg text-white/90 drop-shadow-sm">{t('homepage.subtitle')}</p>
          </div>
        </section>

        <section className="bg-slate-100 py-12">
          <div className="container mx-auto px-4">
             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
                <FeatureCard onClick={() => handleFeatureClick('nearby')} icon={<Search className="w-10 h-10" />} title={t('homepage.feature.nearby')} />
                <FeatureCard onClick={() => handleFeatureClick('reservation')} icon={<Ticket className="w-10 h-10" />} title={t('homepage.feature.reservation')} />
                <FeatureCard onClick={() => handleFeatureClick('vehicle')} icon={<Bus className="w-10 h-10" />} title={t('homepage.feature.vehicle')} />
                <FeatureCard onClick={() => handleFeatureClick('ai-planner')} icon={<Sparkles className="w-10 h-10" />} title={t('homepage.feature.ai_planner')} />
                <FeatureCard onClick={() => handleFeatureClick('emergency')} icon={<Phone className="w-10 h-10" />} title={t('homepage.feature.emergency')} />
                <FeatureCard onClick={() => handleFeatureClick('favourites')} icon={<Star className="w-10 h-10" />} title={t('homepage.feature.favourites')} />
              </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-1">
              <Card className="mb-6 p-4">
                 <div className="flex items-center justify-center mb-4">
                  <Bus className="mr-2 h-6 w-6 text-primary" />
                  <h3 className="text-center text-lg font-semibold text-foreground">
                    {t('homepage.find_bus_or_route_title')}
                  </h3>
                </div>
                 {!hasApiKey && (
                    <Alert variant="destructive" className="mb-4">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertTitle>{t('itinerary_planner.api_key_missing_title')}</AlertTitle>
                        <AlertDescription>
                           {t('itinerary_planner.api_key_missing_description_short')}
                        </AlertDescription>
                    </Alert>
                )}
                <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
                  <div className="relative col-span-1 sm:col-span-4">
                    <Input
                      placeholder={t('homepage.from_placeholder_bus')}
                      className="h-12 w-full rounded-lg bg-white pl-4 text-base"
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                    />
                     { (fromSuggestions.length > 0 || (isFromSuggestionLoading && hasApiKey)) &&
                        <Card className='absolute z-10 mt-1 w-full'>
                          { 
                            fromSuggestions.map((s, i) => (
                              <div key={`${s}-${i}`} onClick={() => handleSuggestionClick(setFrom, s, setFromSuggestions)} className='p-2 hover:bg-muted cursor-pointer'>{s}</div>
                            ))
                          }
                          { isFromSuggestionLoading && hasApiKey && <p className='p-2 text-sm text-muted-foreground'>{t('homepage.suggestions.loading')}</p> }
                        </Card>
                      }
                  </div>

                  <Button
                    variant="outline"
                    size="icon"
                    className="mx-auto h-10 w-10 shrink-0 rounded-full border-2"
                    onClick={() => {
                      const temp = from;
                      setFrom(to);
                      setTo(temp);
                    }}
                  >
                    <ArrowRightLeft className="h-5 w-5 text-muted-foreground" />
                  </Button>

                  <div className="relative col-span-1 sm:col-span-4">
                    <Input
                      placeholder={t('homepage.to_placeholder')}
                      className="h-12 w-full rounded-lg bg-white pl-4 text-base"
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                    />
                     { (toSuggestions.length > 0 || (isToSuggestionLoading && hasApiKey)) &&
                        <Card className='absolute z-10 mt-1 w-full'>
                          { 
                            toSuggestions.map((s, i) => (
                              <div key={`${s}-${i}`} onClick={() => handleSuggestionClick(setTo, s, setToSuggestions)} className='p-2 hover:bg-muted cursor-pointer'>{s}</div>
                            ))
                          }
                           { isToSuggestionLoading && hasApiKey && <p className='p-2 text-sm text-muted-foreground'>{t('homepage.suggestions.loading')}</p> }
                        </Card>
                      }
                  </div>
                  <div className="col-span-1 sm:col-span-3">
                     <Button className="h-12 w-full bg-primary px-8 text-lg hover:bg-primary/90" onClick={handleRouteSearch} disabled={isRouteLoading}>
                      {isRouteLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {t('homepage.search_button')} <ChevronRight className="ml-1 h-6 w-6" />
                    </Button>
                  </div>
                </div>
              </Card>

              <div className="md:col-span-1">
                <Card className="overflow-hidden">
                  <div className="relative h-[400px] w-full">
                      <GoogleMap
                        mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID!}
                        defaultCenter={INDIA_CENTER}
                        defaultZoom={4.5}
                        gestureHandling={'greedy'}
                        disableDefaultUI={true}
                        className="h-full w-full"
                      >
                        {userLocation && (
                          <AdvancedMarker position={userLocation}>
                            <div className="h-4 w-4 rounded-full bg-blue-500 border-2 border-white shadow-lg animate-pulse"></div>
                          </AdvancedMarker>
                        )}
                        {locations.map((location) => (
                          <AdvancedMarker
                            key={location.id}
                            position={location.position}
                            title={location.name}
                          >
                            <div className="group relative">
                              <div className="absolute -top-8 left-1/2 -translate-x-1/2 rounded-md bg-white px-2 py-1 text-xs font-semibold shadow-md opacity-0 group-hover:opacity-100">
                                {location.name}
                              </div>
                              <MapPin className="h-7 w-7 text-primary drop-shadow-md" />
                            </div>
                          </AdvancedMarker>
                        ))}
                         {routePoints.map((point, index) => (
                          <AdvancedMarker
                            key={`route-${point.id}`}
                            position={point.position}
                            title={point.name}
                          >
                            <div className="group relative">
                               <div className="absolute -top-8 left-1/2 -translate-x-1/2 rounded-md bg-white px-2 py-1 text-xs font-semibold shadow-md ">
                                {point.name}
                              </div>
                              <CircleDot
                                className={`h-7 w-7 drop-shadow-md ${
                                  index === 0 ? 'text-green-600' : 'text-red-600'
                                }`}
                              />
                            </div>
                          </AdvancedMarker>
                        ))}
                        {routePoints.length === 2 && (
                          <Directions
                            origin={routePoints[0].position}
                            destination={routePoints[1].position}
                          />
                        )}
                      </GoogleMap>
                       <LocationButton userLocation={userLocation} />
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-800 py-8 text-slate-300">
        <div className="container mx-auto px-4 text-center text-sm">
          <p>{t('homepage.copyright', {year: new Date().getFullYear().toString()})}</p>
        </div>
      </footer>
    </div>
  );
}
