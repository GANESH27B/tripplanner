'use client';
import { Search, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import CategoryGrid from '@/components/category-grid';
import PromoBanners from '@/components/promo-banners';

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-2xl font-bold text-foreground">
          What are you looking for?
        </h2>
        <div className="mt-4 flex items-center gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search for Health Drinks"
              className="pl-10"
            />
          </div>
          <Button>
            <Search className="md:hidden" />
            <span className="hidden md:inline">Search</span>
          </Button>
        </div>
        <div className="mt-2 text-sm text-foreground flex items-center justify-end gap-2">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <span>Order with prescription.</span>
            <a href="#" className="font-bold text-primary hover:underline">UPLOAD NOW</a>
        </div>

        <div className="mt-8">
            <CategoryGrid />
        </div>

        <div className="mt-12">
            <PromoBanners />
        </div>
      </div>
    </main>
  );
}
