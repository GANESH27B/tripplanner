import { Bus, Route, Pharmacy } from './types';

// More realistic and spread-out data for India
export const busData: { routes: Route[]; buses: Bus[] } = {
  routes: [
    {
      id: 'route-1',
      name: 'Delhi-Agra Express',
      stops: [
        { id: 'delhi-stop-1', name: 'ISBT Kashmiri Gate', position: { lat: 28.6667, lng: 77.2333 } },
        { id: 'delhi-stop-2', name: 'Noida Sector 18', position: { lat: 28.5706, lng: 77.3232 } },
        { id: 'agra-stop-1', name: 'Agra Cantt', position: { lat: 27.1583, lng: 78.0063 } },
        { id: 'agra-stop-2', name: 'Taj Mahal', position: { lat: 27.1751, lng: 78.0421 } },
      ],
      path: [
        { lat: 28.6667, lng: 77.2333 },
        { lat: 28.5706, lng: 77.3232 },
        { lat: 27.86, lng: 77.65 },
        { lat: 27.1583, lng: 78.0063 },
        { lat: 27.1751, lng: 78.0421 },
      ],
    },
    {
      id: 'route-2',
      name: 'Mumbai-Pune Deluxe',
      stops: [
        { id: 'mumbai-stop-1', name: 'Dadar TT', position: { lat: 19.0176, lng: 72.8479 } },
        { id: 'mumbai-stop-2', name: 'Vashi', position: { lat: 19.0733, lng: 72.9984 } },
        { id: 'pune-stop-1', name: 'Wakad', position: { lat: 18.6186, lng: 73.7667 } },
        { id: 'pune-stop-2', name: 'Swargate', position: { lat: 18.5015, lng: 73.8645 } },
      ],
      path: [
        { lat: 19.0176, lng: 72.8479 },
        { lat: 19.0733, lng: 72.9984 },
        { lat: 18.8, lng: 73.35 },
        { lat: 18.6186, lng: 73.7667 },
        { lat: 18.5015, lng: 73.8645 },
      ],
    },
    {
      id: 'route-3',
      name: 'Bangalore City Circle',
      stops: [
        { id: 'bng-stop-1', name: 'Majestic', position: { lat: 12.9767, lng: 77.5752 } },
        { id: 'bng-stop-2', name: 'Koramangala', position: { lat: 12.9352, lng: 77.6245 } },
        { id: 'bng-stop-3', name: 'Indiranagar', position: { lat: 12.9784, lng: 77.6408 } },
        { id: 'bng-stop-4', name: 'Hebbal', position: { lat: 13.038, lng: 77.5919 } },
      ],
      path: [
        { lat: 12.9767, lng: 77.5752 },
        { lat: 12.9352, lng: 77.6245 },
        { lat: 12.9784, lng: 77.6408 },
        { lat: 13.038, lng: 77.5919 },
        { lat: 12.9767, lng: 77.5752 },
      ],
    },
  ],
  buses: [
    { id: 'bus-101', routeId: 'route-1', position: { lat: 28.61, lng: 77.27 }, nextStop: 'Noida Sector 18', eta: '15 mins' },
    { id: 'bus-102', routeId: 'route-1', position: { lat: 27.5, lng: 77.8 }, nextStop: 'Agra Cantt', eta: '25 mins' },
    { id: 'bus-201', routeId: 'route-2', position: { lat: 19.05, lng: 72.95 }, nextStop: 'Vashi', eta: '5 mins' },
    { id: 'bus-301', routeId: 'route-3', position: { lat: 12.95, lng: 77.6 }, nextStop: 'Koramangala', eta: '10 mins' },
    { id: 'bus-302', routeId: 'route-3', position: { lat: 13.0, lng: 77.62 }, nextStop: 'Hebbal', eta: '12 mins' },
  ],
};

export const pharmacyData: Pharmacy[] = [
    { id: 'pharm-1', name: 'Apollo Pharmacy, Delhi', position: { lat: 28.6139, lng: 77.2090 } },
    { id: 'pharm-2', name: 'MedPlus, Mumbai', position: { lat: 19.0760, lng: 72.8777 } },
    { id: 'pharm-3', name: 'Wellness Forever, Pune', position: { lat: 18.5204, lng: 73.8567 } },
    { id: 'pharm-4', name: 'Frank Ross, Kolkata', position: { lat: 22.5726, lng: 88.3639 } },
    { id: 'pharm-5', name: 'Trust Pharmacy, Chennai', position: { lat: 13.0827, lng: 80.2707 } },
    { id: 'pharm-6', name: 'Himalaya Store, Bangalore', position: { lat: 12.9716, lng: 77.5946 } },
];
