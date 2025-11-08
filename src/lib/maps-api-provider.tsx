'use client';

import { APIProvider } from '@vis.gl/react-google-maps';
import { Skeleton } from '@/components/ui/skeleton';

export default function MapsApiProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-muted/50 p-8 text-center">
        <h2 className="text-2xl font-bold text-destructive">
          Google Maps API Key is Missing
        </h2>
        <p className="mt-2 max-w-md text-muted-foreground">
          To display the map, you need to provide a Google Maps API key. Please
          create a `.env.local` file in the root of your project and add the
          following line:
        </p>
        <pre className="mt-4 rounded-md bg-card p-4 text-sm font-code text-card-foreground">
          <code>NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=&quot;YOUR_API_KEY_HERE&quot;</code>
        </pre>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Make sure to enable the &quot;Maps JavaScript API&quot; in your Google Cloud
          Console.
        </p>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey} libraries={['marker', 'geometry']}>
      {children}
    </APIProvider>
  );
}
