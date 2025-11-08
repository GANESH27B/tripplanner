'use client';

import { useState } from 'react';
import { Clock, MapPin } from 'lucide-react';

import type { Route } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/lib/i18n';

interface BusRoutesProps {
  routes: Route[];
  selectedRouteId: string | null;
  onRouteSelect: (id: string) => void;
}

export default function BusRoutes({
  routes,
  selectedRouteId,
  onRouteSelect,
}: BusRoutesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const { t } = useTranslation();

  const filteredRoutes = routes.filter(
    (route) =>
      route.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      route.number.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-full flex-col">
      <div className="p-4">
        <Input
          placeholder={t('searchRoute')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <ScrollArea className="flex-1">
        <div className="space-y-4 p-4 pt-0">
          {filteredRoutes.map((route) => (
            <Card
              key={route.id}
              onClick={() => onRouteSelect(route.id)}
              className={cn(
                'cursor-pointer transition-all hover:shadow-md',
                selectedRouteId === route.id
                  ? 'border-primary ring-2 ring-primary ring-offset-2 ring-offset-background'
                  : 'border-border'
              )}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-medium">
                  {route.name}
                </CardTitle>
                <Badge
                  style={{
                    backgroundColor: route.color,
                    color: '#fff',
                  }}
                  className="text-white"
                >
                  {route.number}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <MapPin className="mr-2 h-4 w-4 flex-shrink-0" />
                    <span>{t('stops')}: {route.stops.length}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="mr-2 h-4 w-4 flex-shrink-0" />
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
