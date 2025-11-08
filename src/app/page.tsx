'use client';

import Image from 'next/image';
import {
  Bus,
  ArrowRightLeft,
  CalendarDays,
  Plane,
  Train,
  Hotel,
  ChevronRight,
  TicketPercent,
  Ticket,
  CircleHelp,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AppHeader from '@/components/app-header';

const offers = [
  {
    imageId: 'offer-scorpio',
    code: 'GRANDWIN',
    title: 'Win Scorpio, iPhone 17 Pro, PS5 and more',
  },
  {
    imageId: 'offer-grandsale',
    code: 'GRANDSALE',
    title: 'Get 50% OFF* on Bus Bookings',
  },
  {
    imageId: 'offer-rbl',
    code: 'ABHIRBLB',
    title: 'Flat ₹300* off on Bus Booking',
  },
  {
    imageId: 'offer-au',
    code: 'BUSAU200',
    title: 'Save upto ₹200 on AU Cre...',
  },
];

export default function Home() {
  const getImage = (id: string) =>
    PlaceHolderImages.find((img) => img.id === id)?.imageUrl ||
    'https://placehold.co/600x400';

  return (
    <div className="flex min-h-screen w-full flex-col bg-slate-50">
      <AppHeader />
      <main className="flex-1">
        <section className="relative bg-cover bg-center bg-no-repeat py-20 text-white"
          style={{ backgroundImage: `url(${getImage('hero-background')})` }}>
          <div className="absolute inset-0 bg-blue-800/30"></div>
          <div className="container relative z-10 mx-auto px-4">
            <Card className="mx-auto max-w-4xl p-4 sm:p-6">
              <Tabs defaultValue="buses">
                <TabsList className="mb-4 grid w-full grid-cols-4 bg-slate-100">
                  <TabsTrigger value="buses" className="text-base">
                    <Bus className="mr-2 h-5 w-5" /> Buses
                  </TabsTrigger>
                  <TabsTrigger value="flights" className="text-base">
                    <Plane className="mr-2 h-5 w-5" /> Flights
                  </TabsTrigger>
                  <TabsTrigger value="trains" className="text-base">
                    <Train className="mr-2 h-5 w-5" /> Trains
                  </TabsTrigger>
                  <TabsTrigger value="hotels" className="text-base">
                    <Hotel className="mr-2 h-5 w-5" /> Hotels
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="buses">
                  <h2 className="mb-4 text-center text-lg font-semibold text-foreground">
                    India's Fastest Bus Ticket Booking Platform
                  </h2>
                  <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
                    <div className="relative col-span-1 sm:col-span-5">
                      <Bus className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Leaving From"
                        className="h-14 w-full rounded-lg bg-slate-100 pl-12 text-base"
                      />
                    </div>

                    <Button
                      variant="outline"
                      size="icon"
                      className="mx-auto h-10 w-10 shrink-0 rounded-full border-2"
                    >
                      <ArrowRightLeft className="h-5 w-5 text-muted-foreground" />
                    </Button>

                    <div className="relative col-span-1 sm:col-span-5">
                      <Bus className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Going To"
                        className="h-14 w-full rounded-lg bg-slate-100 pl-12 text-base"
                      />
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-1 items-center gap-4 sm:grid-cols-4">
                    <div className="relative">
                      <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        type="text"
                        defaultValue="08/11/2025"
                        className="h-12 w-full rounded-lg bg-slate-100 pl-12 text-base"
                      />
                    </div>
                    <Button variant="outline" className="h-12 text-base font-normal">Today</Button>
                    <Button variant="outline" className="h-12 text-base font-normal">Tomorrow</Button>
                    <Button className="h-12 bg-primary px-8 text-lg hover:bg-primary/90">
                      Search <ChevronRight className="ml-1 h-6 w-6" />
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        </section>

        <section className="bg-background py-12">
          <div className="container mx-auto px-4">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">
                Bus Booking Discount Offers
              </h2>
              <Button variant="link" className="text-primary">
                View All <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {offers.map((offer) => (
                <Card key={offer.code} className="overflow-hidden rounded-xl transition-shadow hover:shadow-lg">
                  <Image
                    src={getImage(offer.imageId)}
                    alt={offer.title}
                    width={400}
                    height={200}
                    className="aspect-video w-full object-cover"
                    data-ai-hint="promotional offer"
                  />
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

       <footer className="bg-slate-800 text-slate-300 py-8">
          <div className="container mx-auto px-4 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} abhibus. All rights reserved.</p>
          </div>
        </footer>
    </div>
  );
}
