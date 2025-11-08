'use client';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

import type { Route } from '@/lib/types';
import { useBusData } from '@/hooks/use-bus-data';

import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { Skeleton } from '@/components/ui/skeleton';
import SidebarContent from '@/components/sidebar-content';
import AppHeader from '@/components/app-header';
import MapsApiProvider from '@/lib/maps-api-provider';

// Dynamically import the MapView component to avoid SSR issues with Google Maps
const MapView = dynamic(() => import('@/components/map-view'), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full" />,
});

export default function Home() {
  const { buses, routes } = useBusData();
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    let watchId: number;
    if (navigator.geolocation) {
      watchId = navigator.geolocation.watchPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ lat: latitude, lng: longitude });
        },
        (error) => {
          console.error("Error getting user location:", error);
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0,
        }
      );
    }

    return () => {
      if (navigator.geolocation && watchId) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, []);

  const selectedRoute =
    routes.find((route) => route.id === selectedRouteId) || null;

  const handleRouteSelect = (id: string) => {
    setSelectedRouteId(id === selectedRouteId ? null : id);
  };

  return (
    <SidebarProvider>
      <div className="flex h-dvh w-full flex-col bg-background">
        <AppHeader />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar>
            <SidebarContent
              routes={routes}
              selectedRouteId={selectedRouteId}
              onRouteSelect={handleRouteSelect}
            />
          </Sidebar>
          <SidebarInset>
            <MapsApiProvider>
              <MapView
                buses={buses}
                routes={routes}
                selectedRoute={selectedRoute}
                userLocation={userLocation}
              />
            </MapsApiProvider>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
