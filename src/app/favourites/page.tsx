
import { Star, Bus } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import AppHeader from '@/components/app-header';

export default function FavouritesPage() {
  return (
     <div className="flex h-screen w-full flex-col bg-slate-50">
        <AppHeader />
        <main className="flex-1 flex items-center justify-center p-4">
            <Card className="w-full max-w-lg text-center">
                 <CardHeader>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                        <Star className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>My Favourites</CardTitle>
                    <CardDescription className="pt-2">
                       This feature is coming soon! You will be able to save your favourite bus routes and stops here for quick access.
                       <br/><br/>
                       (To implement this, you would typically need user authentication and a database to store user preferences.)
                    </CardDescription>
                </CardHeader>
            </Card>
        </main>
    </div>
  );
}

    