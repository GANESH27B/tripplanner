
'use client';

import { useEffect, useState, useMemo } from 'react';
import {
  Map,
  AdvancedMarker,
  InfoWindow,
  useMap,
} from '@vis.gl/react-google-maps';
import { Bus, MapPin } from 'lucide-react';
import type { Bus as BusType, Route } from '@/lib/types';
import { busData } from '@/lib/data';
import { useTranslation } from '@/lib/i18n.tsx';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import Polyline from './polyline';


const INDIA_CENTER = { lat: 20.5937, lng: 78.9629 };

interface MapViewProps {
  selectedRoute: Route | null;
  selectedBus: BusType | null;
}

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


export default function MapView({ selectedRoute, selectedBus }: MapViewProps) {
  const [activeBus, setActiveBus] = useState<BusType | null>(null);
  const map = useMap();
  const { t } = useTranslation();
  const { location: userLocation } = useUserLocation();

  useEffect(() => {
    if (selectedBus) {
      setActiveBus(selectedBus);
      map?.panTo(selectedBus.position);
      map?.setZoom(14);
    }
  }, [selectedBus, map]);

  useEffect(() => {
    if (selectedRoute && selectedRoute.path.length > 0 && map) {
      const bounds = new google.maps.LatLngBounds();
      selectedRoute.path.forEach((pos) => bounds.extend(pos));
      map?.fitBounds(bounds);
    }
  }, [selectedRoute, map]);

  const busesOnSelectedRoute = useMemo(() => {
    if (!selectedRoute) return [];
    return busData.buses.filter((bus) => bus.routeId === selectedRoute.id);
  }, [selectedRoute]);


  const handleBusClick = (bus: BusType) => {
    setActiveBus(bus);
    map?.panTo(bus.position);
  };
  

  return (
    <div className="relative h-full w-full">
      <Map
        mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID!}
        defaultCenter={INDIA_CENTER}
        defaultZoom={5}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        className="h-full w-full"
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={false}
        zoomControl={false}
      >
        {/* User's location marker */}
        {userLocation && (
          <AdvancedMarker position={userLocation}>
            <div className="h-4 w-4 rounded-full bg-blue-500 border-2 border-white shadow-lg animate-pulse"></div>
          </AdvancedMarker>
        )}

        {/* Display route polyline */}
        {selectedRoute && <Polyline path={selectedRoute.path} strokeColor="#3F51B5" strokeOpacity={0.8} strokeWeight={4} />}


        {/* Display stops for the selected route */}
        {selectedRoute?.stops.map((stop) => (
          <AdvancedMarker key={stop.id} position={stop.position}>
             <div className="group relative">
               <MapPin className="h-6 w-6 cursor-pointer text-gray-500 drop-shadow-md transition-all group-hover:text-gray-700 group-hover:scale-110" />
            </div>
          </AdvancedMarker>
        ))}

        {/* Display buses for the selected route */}
        {busesOnSelectedRoute.map((bus) => (
           <AdvancedMarker
            key={bus.id}
            position={bus.position}
            onClick={() => handleBusClick(bus)}
          >
            <div className="p-1 bg-white rounded-full shadow-lg">
                <Bus className={`h-6 w-6 cursor-pointer drop-shadow-md transition-all group-hover:scale-110 ${activeBus?.id === bus.id ? 'text-primary' : 'text-slate-700'}`} />
            </div>
          </AdvancedMarker>
        ))}

        {activeBus && (
          <InfoWindow
            position={activeBus.position}
            onCloseClick={() => setActiveBus(null)}
            pixelOffset={[0, -40]}
          >
             <Card className="max-w-sm border-0 shadow-none">
               <CardHeader className="p-2">
                 <CardTitle className="text-base flex items-center justify-between">
                  Bus {activeBus.id}
                  <Badge variant="secondary">{selectedRoute?.name}</Badge>
                 </CardTitle>
               </CardHeader>
               <CardContent className="p-2 pt-0 text-sm text-muted-foreground">
                  <p><b>{t('map_view.next_stop')}:</b> {activeBus.nextStop}</p>
                  <p><b>{t('map_view.eta')}:</b> {activeBus.eta}</p>
               </CardContent>
             </Card>
          </InfoWindow>
        )}
      </Map>
    </div>
  );
}
