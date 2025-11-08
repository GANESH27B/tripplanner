'use client';

import { BusFront, Menu } from 'lucide-react';

import LanguageSwitcher from '@/components/language-switcher';
import { useTranslation } from '@/lib/i18n';
import { SidebarTrigger } from './ui/sidebar';

export default function AppHeader() {
  const { t } = useTranslation();

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card px-4">
      <div className="flex items-center gap-2">
        <div className="md:hidden">
          <SidebarTrigger>
            <Menu />
          </SidebarTrigger>
        </div>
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
