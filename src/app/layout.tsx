import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

import './globals.css';
import { MapsApiProvider } from '@/lib/maps-api-provider';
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
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased',
          inter.variable
        )}
      >
        <TranslationProvider>
          <MapsApiProvider>
            <div className="relative flex min-h-screen flex-col">
              <main className="flex-1">{children}</main>
            </div>
            <Toaster />
          </MapsApiProvider>
        </TranslationProvider>
      </body>
    </html>
  );
}
