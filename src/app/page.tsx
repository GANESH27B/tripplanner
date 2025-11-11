'use client';

import Image from 'next/image';
import {
  Bus,
  ArrowRightLeft,
  CalendarDays,
  Plane,
  Train,
  Hotel,
  ChevronRight,
  MapPin,
  LocateFixed,
  CircleDot,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AppHeader from '@/components/app-header';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  useMap,
} from '@vis.gl/react-google-maps';
import { useEffect, useState } from 'react';
import { generateLocationSuggestions } from '@/ai/flows/location-suggestion-flow';
import { useDebounce } from '@/hooks/use-debounce';
import { useToast } from '@/hooks/use-toast';

const offers = [
  {
    imageId: 'offer-scorpio',
    code: 'GRANDWIN',
    title: 'Win Scorpio, iPhone 17 Pro, PS5 and more',
  },
  {
    imageId: 'offer-grandsale',
    code: 'GRANDSALE',
    title: 'Get 50% OFF* on Bus Bookings',
  },
  {
    imageId: 'offer-rbl',
    code: 'ABHIRBLB',
    title: 'Flat ₹300* off on Bus Booking',
  },
  {
    imageId: 'offer-au',
    code: 'BUSAU200',
    title: 'Save upto ₹200 on AU Cre...',
  },
];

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

export default function Home() {
  const { location: userLocation } = useUserLocation();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [routePoints, setRoutePoints] = useState<RoutePoint[]>([]);
  const [fromSuggestions, setFromSuggestions] = useState<string[]>([]);
  const [toSuggestions, setToSuggestions] = useState<string[]>([]);
  const [isFromSuggestionLoading, setIsFromSuggestionLoading] = useState(false);
  const [isToSuggestionLoading, setIsToSuggestionLoading] = useState(false);
  const [isRouteLoading, setIsRouteLoading] = useState(false);
  const { toast } = useToast();


  const getLocalSuggestions = (query: string) => {
    if (!query) return [];
    return locations.filter(loc => loc.name.toLowerCase().includes(query.toLowerCase())).map(loc => loc.name);
  }

  const debouncedFrom = useDebounce(from, 500);
  const debouncedTo = useDebounce(to, 500);

  useEffect(() => {
    if (debouncedFrom) {
      const localSuggestions = getLocalSuggestions(debouncedFrom);
      setFromSuggestions(localSuggestions);
      setIsFromSuggestionLoading(true);
      generateLocationSuggestions({ query: debouncedFrom })
        .then(res => {
          const aiSuggestions = res.suggestions.filter(s => !localSuggestions.includes(s));
          setFromSuggestions(prev => [...prev, ...aiSuggestions]);
        })
        .catch(error => console.error("Error fetching AI suggestions:", error))
        .finally(() => setIsFromSuggestionLoading(false));
    } else {
      setFromSuggestions([]);
    }
  }, [debouncedFrom]);

  useEffect(() => {
    if (debouncedTo) {
      const localSuggestions = getLocalSuggestions(debouncedTo);
      setToSuggestions(localSuggestions);
      setIsToSuggestionLoading(true);
      generateLocationSuggestions({ query: debouncedTo })
        .then(res => {
          const aiSuggestions = res.suggestions.filter(s => !localSuggestions.includes(s));
          setToSuggestions(prev => [...prev, ...aiSuggestions]);
        })
        .catch(error => console.error("Error fetching AI suggestions:", error))
        .finally(() => setIsToSuggestionLoading(false));
    } else {
      setToSuggestions([]);
    }
  }, [debouncedTo]);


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
        }
    }
    return null;
  };
  
  const handleRouteSearch = async () => {
    if (!from && !to) return;
    
    setIsRouteLoading(true);
    setRoutePoints([]);
    setFromSuggestions([]);
    setToSuggestions([]);

    const points: RoutePoint[] = [];

    if (from) {
        const fromPoint = await geocodeAddress(from);
        if (fromPoint) {
            points.push(fromPoint);
        } else {
            toast({ variant: 'destructive', title: `Could not find location for "${from}"` });
        }
    }

    if (to) {
        const toPoint = await geocodeAddress(to);
        if (toPoint) {
            points.push(toPoint);
        } else {
            toast({ variant: 'destructive', title: `Could not find location for "${to}"` });
        }
    }
    
    setRoutePoints(points);
    setIsRouteLoading(false);
  };


  const handleSuggestionClick = (setter: (val: string) => void, suggestion: string, suggestionSetter: (val: string[]) => void) => {
    setter(suggestion);
    suggestionSetter([]);
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-slate-50">
      <AppHeader />
      <main className="flex-1">
        <section
          className="relative bg-cover bg-center bg-no-repeat py-20 text-white"
          style={{ backgroundImage: `url(${getImage('hero-background')})` }}
        >
          <div className="absolute inset-0 bg-blue-800/30"></div>
          <div className="container relative z-10 mx-auto px-4">
            <Card className="mx-auto max-w-4xl p-4 sm:p-6">
              <Tabs defaultValue="buses">
                <TabsList className="mb-4 grid w-full grid-cols-4 bg-slate-100">
                  <TabsTrigger value="buses" className="text-base">
                    <Bus className="mr-2 h-5 w-5" /> Buses
                  </TabsTrigger>
                  <TabsTrigger value="flights" className="text-base">
                    <Plane className="mr-2 h-5 w-5" /> Flights
                  </TabsTrigger>
                  <TabsTrigger value="trains" className="text-base">
                    <Train className="mr-2 h-5 w-5" /> Trains
                  </TabsTrigger>
                  <TabsTrigger value="hotels" className="text-base">
                    <Hotel className="mr-2 h-5 w-5" /> Hotels
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="buses">
                  <h2 className="mb-4 text-center text-lg font-semibold text-foreground">
                    India's Fastest Bus Ticket Booking Platform
                  </h2>
                  <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
                    <div className="relative col-span-1 sm:col-span-5">
                      <Bus className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Leaving From"
                        className="h-14 w-full rounded-lg bg-slate-100 pl-12 text-base"
                        value={from}
                        onChange={(e) => setFrom(e.target.value)}
                      />
                       { (fromSuggestions.length > 0 || isFromSuggestionLoading) &&
                          <Card className='absolute z-10 mt-1 w-full'>
                            { 
                              fromSuggestions.map(s => (
                                <div key={s} onClick={() => handleSuggestionClick(setFrom, s, setFromSuggestions)} className='p-2 hover:bg-muted cursor-pointer'>{s}</div>
                              ))
                            }
                            { isFromSuggestionLoading && <p className='p-2 text-sm text-muted-foreground'>Loading more...</p> }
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

                    <div className="relative col-span-1 sm:col-span-5">
                      <Bus className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Going To"
                        className="h-14 w-full rounded-lg bg-slate-100 pl-12 text-base"
                        value={to}
                        onChange={(e) => setTo(e.target.value)}
                      />
                       { (toSuggestions.length > 0 || isToSuggestionLoading) &&
                          <Card className='absolute z-10 mt-1 w-full'>
                            { 
                              toSuggestions.map(s => (
                                <div key={s} onClick={() => handleSuggestionClick(setTo, s, setToSuggestions)} className='p-2 hover:bg-muted cursor-pointer'>{s}</div>
                              ))
                            }
                             { isToSuggestionLoading && <p className='p-2 text-sm text-muted-foreground'>Loading more...</p> }
                          </Card>
                        }
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-1 items-center gap-4 sm:grid-cols-4">
                    <div className="relative">
                      <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        type="text"
                        defaultValue="08/11/2025"
                        className="h-12 w-full rounded-lg bg-slate-100 pl-12 text-base"
                      />
                    </div>
                    <Button
                      variant="outline"
                      className="h-12 text-base font-normal"
                    >
                      Today
                    </Button>
                    <Button
                      variant="outline"
                      className="h-12 text-base font-normal"
                    >
                      Tomorrow
                    </Button>
                    <Button className="h-12 bg-primary px-8 text-lg hover:bg-primary/90" onClick={handleRouteSearch} disabled={isRouteLoading}>
                      {isRouteLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Search <ChevronRight className="ml-1 h-6 w-6" />
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        </section>

        <section className="bg-background py-12">
          <div className="container mx-auto px-4">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">
                Bus Booking Discount Offers
              </h2>
              <Button variant="link" className="text-primary">
                View All <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {offers.map((offer) => (
                <Card
                  key={offer.code}
                  className="overflow-hidden rounded-xl transition-shadow hover:shadow-lg"
                >
                  <Image
                    src={getImage(offer.imageId)}
                    alt={offer.title}
                    width={400}
                    height={200}
                    className="aspect-video w-full object-cover"
                    data-ai-hint="promotional offer"
                  />
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-100 py-12">
          <div className="container mx-auto px-4">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-bold text-foreground">
                Top Bus Routes
              </h2>
              <p className="text-muted-foreground">
                Explore maps of major bus terminals across India.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="md:col-span-1">
                <Card>
                  <div className="p-4">
                    <h3 className="mb-4 text-lg font-semibold">
                      Find a Route
                    </h3>
                    <div className="space-y-4">
                      <div className="relative">
                         <Input
                          placeholder="From"
                          className="h-12 w-full rounded-lg bg-white pl-4 text-base"
                          value={from}
                          onChange={(e) => setFrom(e.target.value)}
                        />
                        { (fromSuggestions.length > 0 || isFromSuggestionLoading) &&
                          <Card className='absolute z-10 mt-1 w-full'>
                            { 
                              fromSuggestions.map(s => (
                                <div key={s} onClick={() => handleSuggestionClick(setFrom, s, setFromSuggestions)} className='p-2 hover:bg-muted cursor-pointer'>{s}</div>
                              ))
                            }
                            { isFromSuggestionLoading && <p className='p-2 text-sm text-muted-foreground'>Loading more...</p> }
                          </Card>
                        }
                      </div>
                       <div className="relative">
                        <Input
                          placeholder="To"
                          className="h-12 w-full rounded-lg bg-white pl-4 text-base"
                           value={to}
                          onChange={(e) => setTo(e.target.value)}
                        />
                         { (toSuggestions.length > 0 || isToSuggestionLoading) &&
                          <Card className='absolute z-10 mt-1 w-full'>
                            { 
                              toSuggestions.map(s => (
                                <div key={s} onClick={() => handleSuggestionClick(setTo, s, setToSuggestions)} className='p-2 hover:bg-muted cursor-pointer'>{s}</div>
                              ))
                            }
                             { isToSuggestionLoading && <p className='p-2 text-sm text-muted-foreground'>Loading more...</p> }
                          </Card>
                        }
                      </div>
                      <Button className="w-full h-12 text-base" onClick={handleRouteSearch} disabled={isRouteLoading}>
                        {isRouteLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Search
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
              <div className="md:col-span-2">
                <Card className="overflow-hidden">
                  <div className="relative h-[400px] w-full">
                    <APIProvider
                      apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}
                    >
                      <GoogleMap
                        mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID}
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
                      </GoogleMap>
                       <LocationButton userLocation={userLocation} />
                    </APIProvider>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-800 py-8 text-slate-300">
        <div className="container mx-auto px-4 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} abhibus. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
