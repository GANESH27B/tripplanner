export type Stop = {
  id: string;
  name: string;
  position: {
    lat: number;
    lng: number;
  };
};

export type Route = {
  id: string;
  name: string;
  stops: Stop[];
  path: {
    lat: number;
    lng: number;
  }[];
};

export type Bus = {
  id: string;
  routeId: string;
  position: {
    lat: number;
    lng: number;
  };
  nextStop: string;
  eta: string;
};

export type Pharmacy = {
  id: string;
  name: string;
  position: {
    lat: number;
    lng: number;
  };
};
