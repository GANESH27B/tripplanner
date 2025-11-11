import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

import './globals.css';
import { APIProvider } from '@vis.gl/react-google-maps';
import { TranslationProvider } from '@/lib/i18n.tsx';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Abhibus - Bus, Train, Flight Ticket Booking',
  description:
    'India\'s Fastest Bus Ticket Booking Platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return (
       <html lang="en" suppressHydrationWarning>
         <body>
            <div className="flex h-screen w-full items-center justify-center bg-slate-50">
              <div className="text-center">
                <h1 className="text-2xl font-bold">Google Maps API Key is missing.</h1>
                <p className="text-muted-foreground">
                  Please add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to your .env file.
                </p>
              </div>
            </div>
         </body>
       </html>
    );
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased',
          inter.variable
        )}
      >
        <APIProvider 
          apiKey={apiKey}
          libraries={["geometry", "places", "drawing", "routes"]}
        >
          <TranslationProvider>
              <div className="relative flex min-h-screen flex-col">
                <main className="flex-1">{children}</main>
              </div>
              <Toaster />
          </TranslationProvider>
        </APIProvider>
      </body>
    </html>
  );
}
