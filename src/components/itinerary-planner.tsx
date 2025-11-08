'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bot, ServerCrash } from 'lucide-react';
import Image from 'next/image';

import {
  generateTouristItinerary,
  TouristItineraryOutput,
} from '@/ai/flows/tourist-itinerary-generation';
import { mockBusSchedules } from '@/lib/mock-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from '@/lib/i18n';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Separator } from './ui/separator';

const ItineraryPlanner = () => {
  const [itinerary, setItinerary] = useState<TouristItineraryOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation();

  const FormSchema = z.object({
    destinations: z.string().min(3, {
      message: 'Please enter at least one destination.',
    }),
  });

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      destinations: '',
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setLoading(true);
    setError(null);
    setItinerary(null);
    try {
      const result = await generateTouristItinerary({
        destinations: data.destinations,
        busSchedules: mockBusSchedules,
      });
      setItinerary(result);
    } catch (e) {
      console.error(e);
      setError(t('pleaseTryAgain'));
    } finally {
      setLoading(false);
    }
  }

  const cardImage = PlaceHolderImages.find(img => img.id === 'itinerary-card-image');

  return (
    <div className="p-4 space-y-6">
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Bot className="text-primary" />
            {t('planYourTrip')}
          </CardTitle>
          <CardDescription>Enter your destinations to get a smart itinerary.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="destinations"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-semibold">Destinations</FormLabel>
                    <FormControl>
                      <Input placeholder={t('destinationsPlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? t('generating') : t('generateItinerary')}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="mt-6">
        {loading && (
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2 mt-2" />
            </CardHeader>
            <CardContent className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </CardContent>
          </Card>
        )}
        {error && (
            <Alert variant="destructive">
                <ServerCrash className="h-4 w-4" />
                <AlertTitle>{t('errorGenerating')}</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {itinerary && (
          <Card className="overflow-hidden">
            {cardImage && (
                <div className="relative h-40 w-full">
                    <Image
                        src={cardImage.imageUrl}
                        alt={cardImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={cardImage.imageHint}
                    />
                </div>
            )}
            <CardHeader>
              <CardTitle>{t('yourAIGeneratedItinerary')}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="prose prose-sm max-w-none text-foreground dark:prose-invert">
                    {itinerary.itinerary.split('\n').map((line, index) => {
                        if (line.trim().startsWith('**') && line.trim().endsWith('**')) {
                            return <h3 key={index}>{line.replaceAll('**', '')}</h3>
                        }
                        if (line.trim().startsWith('*')) {
                            return <li key={index}>{line.replace('*','').trim()}</li>
                        }
                        if(line.trim() === '') {
                            return <Separator key={index} className="my-4" />;
                        }
                        return <p key={index}>{line}</p>;
                    })}
                </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ItineraryPlanner;
