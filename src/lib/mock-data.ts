import type { Route } from './types';

// Mock data for bus routes in Pune, India
export const mockRoutes: Route[] = [
  {
    id: 'route-1',
    name: 'Katraj to Swargate',
    number: '2',
    color: '#d32f2f', // Red
    stops: [
      { id: 'stop-1-1', name: 'Katraj Dairy', position: { lat: 18.448, lng: 73.864 } },
      { id: 'stop-1-2', name: 'Bharati Vidyapeeth', position: { lat: 18.459, lng: 73.859 } },
      { id: 'stop-1-3', name: 'Padmavati', position: { lat: 18.473, lng: 73.863 } },
      { id: 'stop-1-4', name: 'Swargate', position: { lat: 18.500, lng: 73.865 } },
    ],
    path: [
      { lat: 18.448, lng: 73.864 },
      { lat: 18.459, lng: 73.859 },
      { lat: 18.473, lng: 73.863 },
      { lat: 18.500, lng: 73.865 },
    ],
  },
  {
    id: 'route-2',
    name: 'Hinjewadi to Pune Station',
    number: '100',
    color: '#388e3c', // Green
    stops: [
      { id: 'stop-2-1', name: 'Infosys Phase 2', position: { lat: 18.591, lng: 73.738 } },
      { id: 'stop-2-2', name: 'Wakad Bridge', position: { lat: 18.597, lng: 73.768 } },
      { id: 'stop-2-3', name: 'Aundh', position: { lat: 18.558, lng: 73.807 } },
      { id: 'stop-2-4', name: 'Shivaji Nagar', position: { lat: 18.531, lng: 73.851 } },
      { id: 'stop-2-5', name: 'Pune Station', position: { lat: 18.528, lng: 73.873 } },
    ],
    path: [
      { lat: 18.591, lng: 73.738 },
      { lat: 18.597, lng: 73.768 },
      { lat: 18.558, lng: 73.807 },
      { lat: 18.531, lng: 73.851 },
      { lat: 18.528, lng: 73.873 },
    ],
  },
  {
    id: 'route-3',
    name: 'Kothrud to Hadapsar',
    number: '133',
    color: '#1976d2', // Blue
    stops: [
      { id: 'stop-3-1', name: 'Kothrud Depot', position: { lat: 18.507, lng: 73.808 } },
      { id: 'stop-3-2', name: 'Deccan Gymkhana', position: { lat: 18.520, lng: 73.843 } },
      { id: 'stop-3-3', name: 'Pulgate', position: { lat: 18.509, lng: 73.879 } },
      { id: 'stop-3-4', name: 'Magarpatta City', position: { lat: 18.517, lng: 73.921 } },
      { id: 'stop-3-5', name: 'Hadapsar Gadital', position: { lat: 18.509, lng: 73.931 } },
    ],
    path: [
      { lat: 18.507, lng: 73.808 },
      { lat: 18.520, lng: 73.843 },
      { lat: 18.509, lng: 73.879 },
      { lat: 18.517, lng: 73.921 },
      { lat: 18.509, lng: 73.931 },
    ],
  },
  {
    id: 'route-4',
    name: 'Pune Airport to Deccan',
    number: '102',
    color: '#fbc02d', // Yellow
    stops: [
      { id: 'stop-4-1', name: 'Pune Airport', position: { lat: 18.579, lng: 73.909 } },
      { id: 'stop-4-2', name: 'Viman Nagar', position: { lat: 18.567, lng: 73.914 } },
      { id: 'stop-4-3', name: 'Yerwada', position: { lat: 18.550, lng: 73.882 } },
      { id: 'stop-4-4', name: 'Deccan Gymkhana', position: { lat: 18.520, lng: 73.843 } },
    ],
    path: [
      { lat: 18.579, lng: 73.909 },
      { lat: 18.567, lng: 73.914 },
      { lat: 18.550, lng: 73.882 },
      { lat: 18.520, lng: 73.843 },
    ],
  },
];

// Mock bus schedules for AI Itinerary generation
export const mockBusSchedules = JSON.stringify(mockRoutes.map(route => ({
  routeNumber: route.number,
  routeName: route.name,
  frequency: "Every 15-20 minutes from 6 AM to 11 PM",
  stops: route.stops.map(s => s.name)
})));
