'use client';

import { useState } from 'react';
import type { Route } from '@/lib/types';
import { useBusData } from '@/hooks/use-bus-data';

import AppHeader from '@/components/app-header';
import SidebarContent from '@/components/sidebar-content';
import MapsApiProvider from '@/lib/maps-api-provider';
import MapView from '@/components/map-view';
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';

export default function Home() {
  const { buses, routes } = useBusData();
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(
    routes.length > 0 ? routes[0].id : null
  );

  const selectedRoute = routes.find((r) => r.id === selectedRouteId) || null;

  return (
    <div className="flex h-dvh w-full flex-col bg-background">
      <SidebarProvider>
        <AppHeader />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar>
            <SidebarContent
              routes={routes}
              onRouteSelect={setSelectedRouteId}
              selectedRouteId={selectedRouteId}
            />
          </Sidebar>
          <SidebarInset>
            <MapsApiProvider>
              <MapView
                buses={buses}
                routes={routes}
                selectedRoute={selectedRoute}
              />
            </MapsApiProvider>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </div>
  );
}
