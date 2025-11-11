
'use client'
import { useEffect, useState } from 'react';
import { useMap } from '@vis.gl/react-google-maps';

type PolylineProps = google.maps.PolylineOptions;

const Polyline: React.FC<PolylineProps> = (options) => {
  const map = useMap();
  const [polyline, setPolyline] = useState<google.maps.Polyline | null>(null);

  useEffect(() => {
    if (!map) return;
    if (!polyline) {
      const p = new google.maps.Polyline(options)
      setPolyline(p);
    }
  }, [map, polyline, options]);

  useEffect(() => {
    if (!polyline || !map) return;
    polyline.setMap(map);
    return () => {
        polyline.setMap(null);
    }
  },[polyline, map])

  useEffect(() => {
    if (!polyline || !options.path) return;
    polyline.setPath(options.path);
  }, [polyline, options.path]);

  return null;
};

export default Polyline;
