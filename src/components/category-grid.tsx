'use client';
import Image from 'next/image';
import { Card } from './ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const categories = [
  { name: 'Medicine', discount: 'SAVE 23%', imageId: 'category-medicine' },
  { name: 'Lab Tests', discount: 'UPTO 70% OFF', imageId: 'category-lab-tests' },
  { name: 'Doctor Consult', discount: 'FROM ₹199', imageId: 'category-doctor-consult' },
  { name: 'Branded Substitute', discount: 'UPTO 50% OFF', imageId: 'category-branded-substitute' },
  { name: 'Healthcare', discount: 'UPTO 60% OFF', imageId: 'category-healthcare' },
  { name: 'Health Blogs', imageId: 'category-health-blogs' },
  { name: 'PLUS', discount: 'SAVE 5% EXTRA', imageId: 'category-plus' },
  { name: 'Offers', imageId: 'category-offers' },
];

const CategoryCard = ({ name, discount, imageId }: { name: string; discount?: string; imageId: string }) => {
  const image = PlaceHolderImages.find(img => img.id === imageId);
  return (
    <Card className="flex flex-col items-center justify-center p-4 text-center transition-all hover:shadow-lg cursor-pointer h-full border-none shadow-none bg-transparent">
        {image && (
            <div className="relative h-20 w-20 mb-2">
                <Image
                    src={image.imageUrl}
                    alt={name}
                    width={80}
                    height={80}
                    className="object-contain"
                    data-ai-hint={image.imageHint}
                />
            </div>
        )}
        <p className="font-semibold text-sm text-foreground">{name}</p>
        {discount && (
            <p className="text-xs font-bold text-green-600">{discount}</p>
        )}
    </Card>
  );
};

export default function CategoryGrid() {
  return (
    <div className="relative">
      <Carousel
        opts={{
          align: 'start',
          loop: false,
        }}
        className="w-full"
      >
        <CarouselContent>
          {categories.map((category) => (
            <CarouselItem key={category.name} className="basis-1/4 md:basis-1/6 lg:basis-1/8">
              <CategoryCard {...category} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="hidden md:block">
            <CarouselPrevious className="absolute -left-4 top-1/2 -translate-y-1/2" />
            <CarouselNext className="absolute -right-4 top-1/2 -translate-y-1/2" />
        </div>
      </Carousel>
    </div>
  );
}
