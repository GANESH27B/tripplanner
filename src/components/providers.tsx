'use client';

import { APIProvider } from '@vis.gl/react-google-maps';
import { TranslationProvider } from '@/lib/i18n';

export function Providers({ children }: { children: React.ReactNode }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Google Maps API Key is missing.</h1>
          <p className="text-muted-foreground">
            Please add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to your .env file.
          </p>
        </div>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['geometry', 'places', 'drawing', 'routes']}
    >
      <TranslationProvider>{children}</TranslationProvider>
    </APIProvider>
  );
}
