'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  Map,
  AdvancedMarker,
  InfoWindow,
  useMap,
} from '@vis.gl/react-google-maps';
import type { Bus, Route, Stop } from '@/lib/types';
import { BusFront, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { useTranslation } from '@/lib/i18n';

interface MapViewProps {
  buses: Bus[];
  routes: Route[];
  selectedRoute: Route | null;
}

const BusMarker = ({ bus, route }: { bus: Bus; route?: Route }) => {
  const [infowindowOpen, setInfowindowOpen] = useState(false);
  const { t } = useTranslation();

  if (!route) return null;
  const nextStop = route.stops[bus.nextStopIndex];

  return (
    <AdvancedMarker
      position={bus.position}
      onClick={() => setInfowindowOpen(true)}
    >
      <div
        className="flex h-8 w-8 items-center justify-center rounded-full border-2 bg-background shadow-md"
        style={{ borderColor: route.color }}
      >
        <BusFront className="h-5 w-5" style={{ color: route.color }} />
      </div>
      {infowindowOpen && (
        <InfoWindow
          position={bus.position}
          onCloseClick={() => setInfowindowOpen(false)}
        >
          <Card className="border-0 shadow-none">
            <CardHeader className="p-2">
              <CardTitle className="flex items-center justify-between text-lg">
                {t('route')}
                <Badge style={{ backgroundColor: route.color, color: 'white' }}>
                  {route.number}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-2">
              <p className="text-sm text-muted-foreground">{route.name}</p>
              {nextStop && <p className="text-sm"><b>{t('nextStop')}:</b> {nextStop.name}</p>}
            </CardContent>
          </Card>
        </InfoWindow>
      )}
    </AdvancedMarker>
  );
};

const StopMarker = ({ stop, color }: { stop: Stop, color: string }) => {
  return (
    <AdvancedMarker position={stop.position} title={stop.name}>
      <div className="flex h-5 w-5 items-center justify-center">
        <MapPin className="h-5 w-5" style={{color: color, fill: color, fillOpacity: '0.3'}} />
      </div>
    </AdvancedMarker>
  );
};

const RoutePolyline = ({ route }: { route: Route | null }) => {
  const map = useMap();
  const [polyline, setPolyline] = useState<google.maps.Polyline | null>(null);

  useEffect(() => {
    if (!map || !route) {
      if (polyline) {
        polyline.setMap(null);
      }
      return;
    }

    if (polyline) {
      polyline.setMap(null);
    }
    
    const newPolyline = new google.maps.Polyline({
      path: route.path,
      strokeColor: route.color,
      strokeOpacity: 0.8,
      strokeWeight: 5,
    });
    
    newPolyline.setMap(map);
    setPolyline(newPolyline);
    
    return () => {
      newPolyline.setMap(null);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, route]);

  return null;
}


export default function MapView({
  buses,
  routes,
  selectedRoute,
}: MapViewProps) {
  const [mapCenter, setMapCenter] = useState({ lat: 18.5204, lng: 73.8567 }); // Pune center

  const mapId = process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID || 'DEMO_MAP_ID';

  const visibleBuses = useMemo(() => {
    if (selectedRoute) {
      return buses.filter((bus) => bus.routeId === selectedRoute.id);
    }
    return buses;
  }, [buses, selectedRoute]);

  useEffect(() => {
    if (selectedRoute && selectedRoute.path.length > 0) {
      // Center map on the middle of the route
      const midIndex = Math.floor(selectedRoute.path.length / 2);
      setMapCenter(selectedRoute.path[midIndex]);
    }
  }, [selectedRoute]);

  return (
    <div className="h-full w-full">
      <Map
        defaultZoom={12}
        center={mapCenter}
        mapId={mapId}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
      >
        {visibleBuses.map((bus) => {
          const route = routes.find((r) => r.id === bus.routeId);
          return <BusMarker key={bus.id} bus={bus} route={route} />;
        })}
        <RoutePolyline route={selectedRoute} />
        {selectedRoute && (
          <>
            {selectedRoute.stops.map((stop) => (
              <StopMarker key={stop.id} stop={stop} color={selectedRoute.color} />
            ))}
          </>
        )}
      </Map>
    </div>
  );
}
