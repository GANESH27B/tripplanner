"use client";

import { APIProvider } from "@vis.gl/react-google-maps";

export function MapsApiProvider({ children }: { children: React.ReactNode }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    // This case is handled in the root layout now
    return null;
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
