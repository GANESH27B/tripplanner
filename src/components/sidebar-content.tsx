'use client';

import { Route, Search } from 'lucide-react';
import type { Route as RouteType } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  SidebarContent as SidebarContentArea,
  SidebarHeader,
} from '@/components/ui/sidebar';
import { useTranslation } from '@/lib/i18n';
import BusRoutes from './bus-routes';
import ItineraryPlanner from './itinerary-planner';

interface SidebarContentProps {
  routes: RouteType[];
  selectedRouteId: string | null;
  onRouteSelect: (id: string) => void;
}

export default function SidebarContent({
  routes,
  selectedRouteId,
  onRouteSelect,
}: SidebarContentProps) {
  const { t } = useTranslation();

  return (
    <>
      <SidebarHeader />
      <SidebarContentArea className="p-0">
        <Tabs defaultValue="routes" className="flex h-full flex-col">
          <TabsList className="mx-2 grid w-auto grid-cols-2">
            <TabsTrigger value="routes">
              <Route className="mr-2" />
              {t('busRoutes')}
            </TabsTrigger>
            <TabsTrigger value="planner">
              <Search className="mr-2" />
              {t('itineraryPlanner')}
            </TabsTrigger>
          </TabsList>
          <TabsContent value="routes" className="flex-1 overflow-auto mt-0">
            <BusRoutes
              routes={routes}
              selectedRouteId={selectedRouteId}
              onRouteSelect={onRouteSelect}
            />
          </TabsContent>
          <TabsContent value="planner" className="flex-1 overflow-auto mt-0">
            <ItineraryPlanner />
          </TabsContent>
        </Tabs>
      </SidebarContentArea>
    </>
  );
}
