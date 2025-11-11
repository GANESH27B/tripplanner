
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Ticket, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import AppHeader from '@/components/app-header';
import { busData } from '@/lib/data';

// Mock reservation data - in a real app, this would come from a backend
const reservationData: { [key: string]: string } = {
  'RES12345': 'bus-101',
  'RES67890': 'bus-201',
  'RES54321': 'bus-302',
};

export default function TrackByReservationPage() {
  const [reservationNumber, setReservationNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSearch = () => {
    if (!reservationNumber.trim()) {
      toast({
        variant: 'destructive',
        title: 'Reservation number required',
        description: 'Please enter a reservation number to track your bus.',
      });
      return;
    }

    setIsLoading(true);

    // Simulate API call to find bus by reservation number
    setTimeout(() => {
      const busId = reservationData[reservationNumber.toUpperCase()];
      if (busId) {
        const bus = busData.buses.find(b => b.id === busId);
        if (bus) {
          router.push(`/live-tracking?busId=${bus.id}&routeId=${bus.routeId}`);
        } else {
          toast({
            variant: 'destructive',
            title: 'Bus not found',
            description: `Could not find details for bus ID: ${busId}`,
          });
          setIsLoading(false);
        }
      } else {
        toast({
          variant: 'destructive',
          title: 'Invalid Reservation Number',
          description: 'No bus found for the provided reservation number. Please check and try again.',
        });
        setIsLoading(false);
      }
    }, 1000); // Simulate network delay
  };

  return (
    <div className="flex h-screen w-full flex-col bg-slate-50">
      <AppHeader />
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Ticket className="h-6 w-6 text-primary" />
              Track Bus by Reservation Number
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex w-full items-center space-x-2">
              <Input
                type="text"
                placeholder="Enter Reservation Number (e.g., RES12345)"
                value={reservationNumber}
                onChange={(e) => setReservationNumber(e.target.value)}
                disabled={isLoading}
              />
              <Button onClick={handleSearch} disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Search className="mr-2 h-4 w-4" />
                )}
                Track
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Enter the reservation number from your ticket to see the live location of your bus.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

    