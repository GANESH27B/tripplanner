'use client';

import { BusFront } from 'lucide-react';

import { SidebarTrigger } from '@/components/ui/sidebar';
import LanguageSwitcher from '@/components/language-switcher';
import { useTranslation } from '@/lib/i18n';

export default function AppHeader() {
  const { t } = useTranslation();

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card px-4">
      <div className="flex items-center gap-2">
        <SidebarTrigger />
        <BusFront className="h-6 w-6 text-primary" />
        <h1 className="font-headline text-xl font-bold tracking-tight text-foreground">
          {t('appTitle')}
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <LanguageSwitcher />
      </div>
    </header>
  );
}
