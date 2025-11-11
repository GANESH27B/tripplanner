
'use client';

import { Phone, Shield, Ambulance } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import AppHeader from '@/components/app-header';
import { useTranslation } from '@/lib/i18n';

export default function EmergencyPage() {
  const { t } = useTranslation();

  const emergencyContacts = [
    {
      name: t('emergency.national'),
      number: '112',
      icon: <Shield className="h-8 w-8 text-red-600" />,
    },
    {
      name: t('emergency.police'),
      number: '100',
      icon: <Shield className="h-8 w-8 text-blue-600" />,
    },
    {
      name: t('emergency.ambulance'),
      number: '108',
      icon: <Ambulance className="h-8 w-8 text-rose-500" />,
    },
     {
      name: t('emergency.support'),
      number: '1800-XXX-XXXX',
      icon: <Phone className="h-8 w-8 text-primary" />,
    },
  ];

  return (
    <div className="flex h-screen w-full flex-col bg-slate-50">
      <AppHeader />
      <main className="flex-1 bg-red-50/50 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl text-center">
            <h1 className="text-4xl font-bold text-red-700">{t('emergency.title')}</h1>
            <p className="mt-2 text-lg text-muted-foreground">
                {t('emergency.description')}
            </p>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {emergencyContacts.map((contact) => (
              <Card key={contact.name} className="text-left">
                <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                    {contact.icon}
                    <CardTitle className="text-xl">{contact.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-slate-800 tracking-widest">
                    {contact.number}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

    