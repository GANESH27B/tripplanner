'use client';

import { useEffect, useState } from 'react';
import { useMap } from '@vis.gl/react-google-maps';

interface DirectionsProps {
  origin: google.maps.LatLngLiteral;
  destination: google.maps.LatLngLiteral;
}

export default function Directions({ origin, destination }: DirectionsProps) {
  const map = useMap();
  const [directionsService, setDirectionsService] =
    useState<google.maps.DirectionsService | null>(null);
  const [directionsRenderer, setDirectionsRenderer] =
    useState<google.maps.DirectionsRenderer | null>(null);

  useEffect(() => {
    if (!map) return;
    if (!directionsService) {
      setDirectionsService(new google.maps.DirectionsService());
    }
    if (!directionsRenderer) {
      const renderer = new google.maps.DirectionsRenderer({
        suppressMarkers: true,
        polylineOptions: {
            strokeColor: '#3F51B5',
            strokeWeight: 5,
            strokeOpacity: 0.8
        }
      });
      setDirectionsRenderer(renderer);
    }
  }, [map, directionsService, directionsRenderer]);

  useEffect(() => {
    if (directionsRenderer) {
        directionsRenderer.setMap(map);
    }
  },[directionsRenderer, map])

  useEffect(() => {
    if (!directionsService || !directionsRenderer) return;

    directionsService
      .route({
        origin: origin,
        destination: destination,
        travelMode: google.maps.TravelMode.DRIVING,
      })
      .then((response) => {
        directionsRenderer.setDirections(response);

        if (map) {
            const bounds = new google.maps.LatLngBounds();
            bounds.extend(origin);
            bounds.extend(destination);
            map.fitBounds(bounds, 100);
        }
      })
      .catch((e) => console.error('Directions request failed due to ' + e));

      return () => {
        directionsRenderer.setMap(null);
      }
  }, [directionsService, directionsRenderer, origin, destination, map]);

  return null;
}
