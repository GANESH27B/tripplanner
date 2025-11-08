'use client';

import { useState, useEffect, useRef } from 'react';
import { mockRoutes } from '@/lib/mock-data';
import type { Bus, Route } from '@/lib/types';

const SIMULATION_INTERVAL = 2000; // Update every 2 seconds
const BUS_SPEED = 0.05; // Progress per interval

// Helper to get a point along a polyline
const getPointAlongPolyline = (path: { lat: number; lng: number }[], progress: number) => {
  const totalLength = path.length - 1;
  const currentPos = totalLength * progress;
  const segmentIndex = Math.floor(currentPos);
  const segmentProgress = currentPos - segmentIndex;

  if (segmentIndex >= path.length - 1) {
    return path[path.length - 1];
  }

  const start = path[segmentIndex];
  const end = path[segmentIndex + 1];

  const lat = start.lat + (end.lat - start.lat) * segmentProgress;
  const lng = start.lng + (end.lng - start.lng) * segmentProgress;

  return { lat, lng };
};

const initializeBuses = (): Bus[] => {
  const buses: Bus[] = [];
  mockRoutes.forEach((route) => {
    // Add 2 buses per route
    for (let i = 0; i < 2; i++) {
      const progress = Math.random();
      const position = getPointAlongPolyline(route.path, progress);
      buses.push({
        id: `${route.id}-bus-${i}`,
        routeId: route.id,
        position,
        progress,
        direction: 1,
        nextStopIndex: 0
      });
    }
  });
  return buses;
};

export const useBusData = () => {
  const [routes] = useState<Route[]>(mockRoutes);
  const [buses, setBuses] = useState<Bus[]>([]);
  const busesRef = useRef<Bus[]>([]);

  useEffect(() => {
    const initialBuses = initializeBuses();
    setBuses(initialBuses);
    busesRef.current = initialBuses;

    const intervalId = setInterval(() => {
      busesRef.current = busesRef.current.map((bus) => {
        let newProgress = bus.progress + BUS_SPEED * bus.direction;
        let newDirection = bus.direction;

        if (newProgress >= 1) {
          newProgress = 1;
          newDirection = -1;
        } else if (newProgress <= 0) {
          newProgress = 0;
          newDirection = 1;
        }
        
        const route = routes.find(r => r.id === bus.routeId);
        if(!route) return bus;

        const newPosition = getPointAlongPolyline(route.path, newProgress);

        // Find next stop
        let nextStopIndex = bus.nextStopIndex;
        if(route.stops.length > 1) {
          const pathProgress = newProgress * (route.path.length-1);
          // Simplified next stop logic
          let closestStopIndex = 0;
          let minDistance = Infinity;
          route.stops.forEach((stop, index) => {
            const stopPathIndex = route.path.findIndex(p => p.lat === stop.position.lat && p.lng === stop.position.lng);
            if(stopPathIndex !== -1) {
              const distance = (newDirection === 1) ? stopPathIndex - pathProgress : pathProgress - stopPathIndex;
              if (distance > 0 && distance < minDistance) {
                minDistance = distance;
                closestStopIndex = index;
              }
            }
          });
          nextStopIndex = closestStopIndex;
        }
        

        return {
          ...bus,
          progress: newProgress,
          direction: newDirection,
          position: newPosition,
          nextStopIndex,
        };
      });
      setBuses([...busesRef.current]);
    }, SIMULATION_INTERVAL);

    return () => clearInterval(intervalId);
  }, [routes]);

  return { buses, routes };
};
