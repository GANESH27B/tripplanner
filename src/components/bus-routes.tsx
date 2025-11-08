'use client';

import { useState } from 'react';
import { Clock, MapPin, Bus, LocateFixed, Loader2 } from 'lucide-react';

import type { Route, Stop } from '@/lib/types';
import { getDistance } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/lib/i18n';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Separator } from './ui/separator';

interface BusRoutesProps {
  routes: Route[];
  selectedRouteId: string | null;
  onRouteSelect: (id: string) => void;
}

type NearbyStop = Stop & { routeId: string; routeNumber: string; routeName: string; routeColor: string; distance: number };

export default function BusRoutes({
  routes,
  selectedRouteId,
  onRouteSelect,
}: BusRoutesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [nearbyStops, setNearbyStops] = useState<NearbyStop[]>([]);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const { t } = useTranslation();

  const handleFindNearby = () => {
    setIsLocating(true);
    setLocationError(null);
    setSearchTerm('');
    setNearbyStops([]);

    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const allStops: NearbyStop[] = [];

        routes.forEach((route) => {
          route.stops.forEach((stop) => {
            const distance = getDistance(
              { lat: latitude, lng: longitude },
              stop.position
            );
            allStops.push({
              ...stop,
              routeId: route.id,
              routeName: route.name,
              routeNumber: route.number,
              routeColor: route.color,
              distance,
            });
          });
        });

        allStops.sort((a, b) => a.distance - b.distance);
        setNearbyStops(allStops.slice(0, 10)); // show top 10
        setIsLocating(false);
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError('You denied the request for Geolocation.');
            break;
          case error.POSITION_UNAVAILABLE:
            setLocationError('Location information is unavailable.');
            break;
          case error.TIMEOUT:
            setLocationError('The request to get user location timed out.');
            break;
          default:
            setLocationError('An unknown error occurred.');
            break;
        }
        setIsLocating(false);
      }
    );
  };

  const filteredRoutes = routes.filter(
    (route) =>
      route.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      route.number.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-full flex-col">
      <div className="p-4 space-y-3">
        <Input
          placeholder={t('searchRoute')}
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setNearbyStops([]);
            setLocationError(null);
          }}
        />
        <Button
          variant="outline"
          className="w-full"
          onClick={handleFindNearby}
          disabled={isLocating}
        >
          {isLocating ? (
            <Loader2 className="animate-spin" />
          ) : (
            <LocateFixed />
          )}
          {isLocating ? 'Finding your location...' : 'Find Bus Stops Near Me'}
        </Button>
      </div>

      {locationError && (
        <div className="px-4">
          <Alert variant="destructive">
            <AlertTitle>Location Error</AlertTitle>
            <AlertDescription>{locationError}</AlertDescription>
          </Alert>
        </div>
      )}

      <ScrollArea className="flex-1">
        <div className="space-y-2 p-4 pt-0">
          {nearbyStops.length > 0 && (
            <>
               <h3 className="px-1 text-sm font-semibold text-foreground mb-2">Nearby Stops</h3>
               {nearbyStops.map((stop) => (
                <Card
                  key={`${stop.id}-${stop.routeId}`}
                  onClick={() => onRouteSelect(stop.routeId)}
                  className={cn(
                    'cursor-pointer transition-all hover:shadow-md hover:border-primary/50',
                    selectedRouteId === stop.routeId
                      ? 'border-primary ring-2 ring-primary/20'
                      : 'border-border'
                  )}
                >
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-semibold tracking-tight">
                      {stop.name}
                    </CardTitle>
                    <Badge
                      style={{
                        backgroundColor: stop.routeColor,
                        color: '#fff',
                      }}
                      className="text-white text-xs"
                    >
                      {stop.routeNumber}
                    </Badge>
                  </CardHeader>
                  <CardContent className="pt-2">
                     <p className="text-xs text-muted-foreground">{stop.routeName}</p>
                     <p className="text-xs font-medium text-primary">{stop.distance.toFixed(2)} km away</p>
                  </CardContent>
                </Card>
              ))}
              <Separator className="my-4" />
            </>
          )}

          {searchTerm && nearbyStops.length === 0 && filteredRoutes.map((route) => (
            <Card
              key={route.id}
              onClick={() => onRouteSelect(route.id)}
              className={cn(
                'cursor-pointer transition-all hover:shadow-md hover:border-primary/50',
                selectedRouteId === route.id
                  ? 'border-primary ring-2 ring-primary/20'
                  : 'border-border'
              )}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-semibold tracking-tight">
                  {route.name}
                </CardTitle>
                <Badge
                  style={{
                    backgroundColor: route.color,
                    color: '#fff',
                  }}
                  className="text-white text-xs"
                >
                  {route.number}
                </Badge>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="text-xs text-muted-foreground space-y-1">
                  <div className="flex items-center">
                    <MapPin className="mr-1.5 h-3 w-3 flex-shrink-0" />
                    <span>{route.stops.length} {t('stops')}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="mr-1.5 h-3 w-3 flex-shrink-0" />
                    <span>Every 15-20 min</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
