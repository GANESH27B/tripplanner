'use client';
import Image from 'next/image';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const banners = [
  {
    id: 'promo-banner-1',
    title: 'Buy 1 Get 1 FREE',
    description: 'On Full Body Checkups',
    cta: 'Book Now',
    bgColorClass: 'bg-yellow-50',
  },
  {
    id: 'promo-banner-2',
    title: 'Powerful Antioxidant',
    description: 'REPAIR & PROTECT Cells',
    cta: 'Order Now',
    bgColorClass: 'bg-green-50',
  },
  {
    id: 'promo-banner-3',
    title: 'Doctors you can trust',
    description: 'Our doctors are available online 24/7',
    cta: 'Book now from ₹199',
    bgColorClass: 'bg-blue-50',
  },
];

export default function PromoBanners() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {banners.map((banner) => {
        const image = PlaceHolderImages.find(img => img.id === banner.id);
        return (
          <Card key={banner.id} className={`overflow-hidden ${banner.bgColorClass}`}>
            {image && (
              <div className="relative h-48 w-full">
                <Image
                  src={image.imageUrl}
                  alt={banner.title}
                  layout="fill"
                  objectFit="cover"
                  data-ai-hint={image.imageHint}
                />
              </div>
            )}
            <div className="p-4">
              <h3 className="text-lg font-bold">{banner.title}</h3>
              <p className="text-sm text-muted-foreground">{banner.description}</p>
              <Button className="mt-4 w-full">{banner.cta}</Button>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
