export type Stop = {
  id: string;
  name: string;
  position: { lat: number; lng: number };
};

export type Route = {
  id: string;
  name: string;
  number: string;
  color: string;
  path: { lat: number; lng: number }[];
  stops: Stop[];
};

export type Bus = {
  id: string;
  routeId: string;
  position: { lat: number; lng: number };
  progress: number;
  direction: 1 | -1;
  nextStopIndex: number;
};
