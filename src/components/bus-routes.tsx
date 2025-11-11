
"use client"

import { useMemo, useState, useEffect, forwardRef, useImperativeHandle } from 'react'
import {
  ChevronDown,
  ChevronRight,
  LocateFixed,
  Clock,
  X,
  Search,
} from 'lucide-react'
import { busData } from '@/lib/data'
import type { Bus, Route } from '@/lib/types'
import { getDistance } from '@/lib/utils'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { ScrollArea } from './ui/scroll-area'
import { useTranslation } from '@/lib/i18n.tsx'
import { Skeleton } from './ui/skeleton'
import { Input } from './ui/input'
import { useToast } from '@/hooks/use-toast'

interface BusRoutesProps {
  onRouteSelect: (route: Route) => void
  onBusSelect: (bus: Bus) => void
  selectedRouteId?: string
}

const BusRoutes = forwardRef((
  { onRouteSelect, onBusSelect, selectedRouteId }: BusRoutesProps,
  ref
) => {
  const [expandedRoute, setExpandedRoute] = useState<string | null>(null)
  const [, setUserLocation] = useState<{
    lat: number
    lng: number
  } | null>(null)
  const [nearbyStops, setNearbyStops] = useState<
    { stop: any; route: any; distance: number }[]
  >([])
  const [isLocating, setIsLocating] = useState(false)
  const [showNearby, setShowNearby] = useState(false);
  const { t } = useTranslation()
  const [searchTerm, setSearchTerm] = useState('')
  const { toast } = useToast()

  const handleFindNearby = () => {
    setIsLocating(true)
    setNearbyStops([])
    setSearchTerm('')
    setShowNearby(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const loc = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          }
          setUserLocation(loc)

          const allStops: {
            stop: any
            route: any
            distance: number
          }[] = []
          busData.routes.forEach((route) => {
            route.stops.forEach((stop) => {
              const distance = getDistance(loc, stop.position)
              allStops.push({ stop, route, distance })
            })
          })

          allStops.sort((a, b) => a.distance - b.distance)
          setNearbyStops(allStops.slice(0, 10))
          setIsLocating(false)
        },
        (error) => {
          console.error('Error getting user location:', error)
          toast({
            variant: 'destructive',
            title: 'Could not get your location',
            description: 'Please ensure you have enabled location services for this site.',
          })
          setIsLocating(false)
          setShowNearby(false);
        }
      )
    } else {
      toast({
        variant: 'destructive',
        title: 'Geolocation not supported',
        description: 'Your browser does not support geolocation.',
      })
      setIsLocating(false)
      setShowNearby(false);
    }
  }

  useImperativeHandle(ref, () => ({
    findNearby: handleFindNearby
  }));

  useEffect(() => {
    if (selectedRouteId) {
      setExpandedRoute(selectedRouteId)
    }
  }, [selectedRouteId])

  const toggleRoute = (routeId: string) => {
    setExpandedRoute(expandedRoute === routeId ? null : routeId)
  }

  const busesByRoute = useMemo(() => {
    return busData.buses.reduce((acc, bus) => {
      if (!acc[bus.routeId]) {
        acc[bus.routeId] = []
      }
      acc[bus.routeId].push(bus)
      return acc
    }, {} as Record<string, Bus[]>)
  }, [])

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    setShowNearby(false);
    if (!term) return

    const lowerCaseTerm = term.toLowerCase()
    
    const foundBus = busData.buses.find(bus => bus.id.toLowerCase() === lowerCaseTerm);

    if (foundBus) {
        const foundRoute = busData.routes.find(route => route.id === foundBus.routeId);
        if (foundRoute) {
            onRouteSelect(foundRoute);
            onBusSelect(foundBus);
            setExpandedRoute(foundRoute.id);
        }
    }
  };

  const filteredRoutes = useMemo(() => {
    if (!searchTerm) {
      return busData.routes
    }
    const lowerCaseSearchTerm = searchTerm.toLowerCase();

    const foundBus = busData.buses.find(bus => bus.id.toLowerCase() === lowerCaseSearchTerm);
    if (foundBus) {
        return busData.routes;
    }

    return busData.routes.filter(
      (route) =>
        route.name.toLowerCase().includes(lowerCaseSearchTerm) ||
        route.stops.some((stop) =>
          stop.name.toLowerCase().includes(lowerCaseSearchTerm)
        )
    )
  }, [searchTerm])

  return (
    <Card className="flex h-full flex-col border-0 shadow-none">
      <CardHeader className="p-4">
        <CardTitle>{t('bus_routes.title')}</CardTitle>
        <div className="relative flex items-center">
          <Input
            placeholder={t('bus_routes.search_bus_placeholder')}
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="pr-8"
          />
          {searchTerm ? (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-0 top-0 h-full w-10"
              onClick={() => handleSearch('')}
            >
              <X className="h-4 w-4" />
            </Button>
          ) : (
             <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          )}
        </div>
        <Button
          onClick={handleFindNearby}
          variant="outline"
          disabled={isLocating}
          className="mt-2"
        >
          <LocateFixed className="mr-2 h-4 w-4" />
          {isLocating ? t('bus_routes.locating') : t('find_nearby')}
        </Button>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-4 pt-0">
        <ScrollArea className="h-full">
          {showNearby && !searchTerm && (
            <div className="mb-4">
              <h3 className="mb-2 px-2 text-sm font-semibold text-muted-foreground">
                {t('nearby_stops.title')}
              </h3>
              <div className="space-y-1 p-2">
                {isLocating ? (
                  <div className="space-y-2">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                  </div>
                ) : (
                  nearbyStops.map(({ stop, route, distance }) => (
                    <div
                      key={`${route.id}-${stop.id}`}
                      className="flex cursor-pointer items-center justify-between rounded-md border p-3 hover:bg-muted"
                      onClick={() => onRouteSelect(route)}
                    >
                      <div>
                        <p className="font-medium">{stop.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {t('bus_routes.route')}: {route.name}
                        </p>
                      </div>
                      <Badge variant="secondary">
                        {distance.toFixed(2)} km
                      </Badge>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          <div className="space-y-1 p-2">
            {filteredRoutes.map((route) => (
              <div key={route.id}>
                <div
                  className="flex cursor-pointer items-center justify-between rounded-lg p-3 transition-colors hover:bg-muted"
                  onClick={() => {
                    onRouteSelect(route)
                    toggleRoute(route.id)
                  }}
                >
                  <div className="flex items-center">
                    {expandedRoute === route.id ? (
                      <ChevronDown className="mr-2 h-4 w-4" />
                    ) : (
                      <ChevronRight className="mr-2 h-4 w-4" />
                    )}
                    <span
                      className={`font-medium ${
                        selectedRouteId === route.id ? 'text-primary' : ''
                      }`}
                    >
                      {route.name}
                    </span>
                  </div>
                  <Badge
                    variant={
                      selectedRouteId === route.id ? 'default' : 'secondary'
                    }
                  >
                    {busesByRoute[route.id]?.length || 0} {t('bus_routes.buses')}
                  </Badge>
                </div>
                {expandedRoute === route.id && (
                  <div className="ml-6 border-l-2 border-primary/20 pl-4">
                    <div className="space-y-1 py-2">
                      {(busesByRoute[route.id] || []).map((bus) => (
                        <div
                          key={bus.id}
                          className="flex cursor-pointer items-center justify-between rounded-md p-2 hover:bg-accent/50"
                          onClick={() => onBusSelect(bus)}
                        >
                          <p className="text-sm">Bus {bus.id}</p>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Clock className="mr-1 h-3 w-3" />
                            <span>{bus.eta} to next stop</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
})
BusRoutes.displayName = 'BusRoutes';
export default BusRoutes;
