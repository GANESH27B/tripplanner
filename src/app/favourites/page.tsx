
'use client';

import { Star, Bus } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import AppHeader from '@/components/app-header';
import { useTranslation } from '@/lib/i18n';

export default function FavouritesPage() {
  const { t } = useTranslation();
  return (
     <div className="flex h-screen w-full flex-col bg-slate-50">
        <AppHeader />
        <main className="flex-1 flex items-center justify-center p-4">
            <Card className="w-full max-w-lg text-center">
                 <CardHeader>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                        <Star className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{t('favourites.title')}</CardTitle>
                    <CardDescription className="pt-2">
                       <span dangerouslySetInnerHTML={{ __html: t('favourites.description') }} />
                    </CardDescription>
                </CardHeader>
            </Card>
        </main>
    </div>
  );
}

    