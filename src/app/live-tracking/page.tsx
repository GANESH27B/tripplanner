'use client';

import { useState } from 'react';
import type { Bus, Route } from '@/lib/types';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MapView from '@/components/map-view';
import BusRoutes from '@/components/bus-routes';
import ItineraryPlanner from '@/components/itinerary-planner';
import { useTranslation } from '@/lib/i18n.tsx';
import AppHeader from '@/components/app-header';

export default function LiveTrackingPage() {
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);
  const { t } = useTranslation();

  const handleRouteSelect = (route: Route) => {
    setSelectedRoute(route);
    setSelectedBus(null);
  };

  const handleBusSelect = (bus: Bus) => {
    setSelectedBus(bus);
    if (bus.routeId !== selectedRoute?.id) {
      // Find and select the route for this bus if it's not already selected
      // This part requires access to the full route list. Assuming busData is imported in BusRoutes
      // and can be accessed or passed up. For now, we'll just set the bus.
    }
  };

  return (
    <div className="flex h-screen w-full flex-col">
       <AppHeader />
      <ResizablePanelGroup direction="horizontal" className="flex-1 border-t">
        <ResizablePanel defaultSize={25} minSize={20} maxSize={40}>
          <div className="flex h-full flex-col">
            <Tabs defaultValue="bus-routes" className="flex flex-1 flex-col">
              <TabsList className="m-2 grid w-auto grid-cols-2 self-start">
                <TabsTrigger value="bus-routes">
                  {t('tabs.bus_routes')}
                </TabsTrigger>
                <TabsTrigger value="itinerary-planner">
                  {t('tabs.itinerary_planner')}
                </TabsTrigger>
              </TabsList>
              <TabsContent value="bus-routes" className="flex-1 overflow-auto">
                <BusRoutes
                  onRouteSelect={handleRouteSelect}
                  onBusSelect={handleBusSelect}
                  selectedRouteId={selectedRoute?.id}
                />
              </TabsContent>
              <TabsContent
                value="itinerary-planner"
                className="flex-1 overflow-auto"
              >
                <ItineraryPlanner />
              </TabsContent>
            </Tabs>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={75}>
          <MapView selectedRoute={selectedRoute} selectedBus={selectedBus} />
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
