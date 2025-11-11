"use client";

import { APIProvider } from "@vis.gl/react-google-maps";

export function MapsApiProvider({ children }: { children: React.ReactNode }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    // This case is handled in the page.tsx, but as a fallback
    return (
      <div className="flex h-screen w-full items-center justify-center">
        API Key is missing.
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      libraries={["geometry", "places", "drawing", "routes"]}
    >
      {children}
    </APIProvider>
  );
}

    