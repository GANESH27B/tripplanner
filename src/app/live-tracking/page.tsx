
'use client';

import { Suspense, useState, useEffect, useRef } from 'react';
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
import { useSearchParams } from 'next/navigation';
import { busData } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';

function LiveTrackingContent() {
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const busRoutesRef = useRef<{ findNearby: () => void }>(null);
  const [activeTab, setActiveTab] = useState('bus-routes');


  useEffect(() => {
    const routeId = searchParams.get('routeId');
    const busId = searchParams.get('busId');
    const action = searchParams.get('action');
    const tab = searchParams.get('tab');

    if (tab) {
        setActiveTab(tab);
    }

    if (action === 'findNearby' && busRoutesRef.current) {
        busRoutesRef.current.findNearby();
    }

    if (routeId) {
      const route = busData.routes.find(r => r.id === routeId);
      if (route) {
        setSelectedRoute(route);
      }
    }

    if (busId) {
      const bus = busData.buses.find(b => b.id === busId);
      if (bus) {
        setSelectedBus(bus);
        if (!selectedRoute || bus.routeId !== selectedRoute.id) {
          const route = busData.routes.find(r => r.id === bus.routeId);
          if (route) {
            setSelectedRoute(route);
          }
        }
      }
    }
  }, [searchParams, selectedRoute]);


  const handleRouteSelect = (route: Route) => {
    setSelectedRoute(route);
    setSelectedBus(null);
  };

  const handleBusSelect = (bus: Bus) => {
    setSelectedBus(bus);
    if (bus.routeId !== selectedRoute?.id) {
      const route = busData.routes.find(r => r.id === bus.routeId);
       if (route) {
         setSelectedRoute(route);
       }
    }
  };

  return (
      <ResizablePanelGroup direction="horizontal" className="flex-1 border-t">
        <ResizablePanel defaultSize={25} minSize={20} maxSize={40}>
          <div className="flex h-full flex-col">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-1 flex-col">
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
                  ref={busRoutesRef}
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
  );
}


export default function LiveTrackingPage() {
    return (
        <div className="flex h-screen w-full flex-col">
            <AppHeader />
            <Suspense fallback={<div className="flex-1 p-4"><Skeleton className="h-full w-full" /></div>}>
                <LiveTrackingContent />
            </Suspense>
        </div>
    );
}
