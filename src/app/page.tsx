'use client';

import AppHeader from '@/components/app-header';
import FeatureGrid from '@/components/feature-grid';
import { Sidebar, SidebarProvider } from '@/components/ui/sidebar';

export default function Home() {
  return (
    <div className="flex h-dvh w-full flex-col bg-background">
      <SidebarProvider>
        <AppHeader />
        <div className="flex flex-1 flex-col overflow-hidden">
          <main className="flex-1 overflow-y-auto p-4 md:p-6">
            <FeatureGrid />
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
}
