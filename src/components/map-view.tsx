'use client';

import { useState, useMemo } from 'react';
import {
  Map,
  AdvancedMarker,
  InfoWindow,
  useMap,
} from '@vis.gl/react-google-maps';
import { MapPin } from 'lucide-react';
import { Card, CardHeader, CardTitle } from './ui/card';
import { pharmacyData } from '@/lib/data';
import type { Pharmacy } from '@/lib/types';

const INDIA_CENTER = { lat: 20.5937, lng: 78.9629 };

export default function MapView() {
  const [selectedPharmacy, setSelectedPharmacy] = useState<Pharmacy | null>(
    null
  );

  return (
    <div className="relative h-full w-full">
      <Map
        mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID}
        defaultCenter={INDIA_CENTER}
        defaultZoom={5}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        className="h-full w-full"
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={false}
        zoomControl={false}
      >
        {pharmacyData.map((pharmacy) => (
          <AdvancedMarker
            key={pharmacy.id}
            position={pharmacy.position}
            onClick={() => setSelectedPharmacy(pharmacy)}
          >
            <div className="group relative">
              <MapPin className="h-7 w-7 cursor-pointer text-teal-500 drop-shadow-md transition-all group-hover:text-teal-700 group-hover:scale-110" />
            </div>
          </AdvancedMarker>
        ))}

        {selectedPharmacy && (
          <InfoWindow
            position={selectedPharmacy.position}
            onCloseClick={() => setSelectedPharmacy(null)}
            pixelOffset={[0, -30]}
          >
            <Card className="max-w-sm border-0 shadow-none">
              <CardHeader className="p-2">
                <CardTitle className="text-base">
                  {selectedPharmacy.name}
                </CardTitle>
              </CardHeader>
            </Card>
          </InfoWindow>
        )}
      </Map>
    </div>
  );
}
