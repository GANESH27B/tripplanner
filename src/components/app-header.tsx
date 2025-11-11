'use client';

import Link from 'next/link';
import {
  TicketPercent,
  Ticket,
  User,
  Crown,
  Map,
  Bus,
  ChevronLeft,
} from 'lucide-react';
import { Button } from './ui/button';
import LanguageSwitcher from './language-switcher';
import { useTranslation } from '@/lib/i18n';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function AppHeader() {
  const { t } = useTranslation();
  const pathname = usePathname();
  const router = useRouter();

  const isHomePage = pathname === '/';

  return (
    <header className="flex h-20 shrink-0 items-center justify-between border-b bg-white px-4 shadow-sm md:px-6">
      <div className="flex items-center gap-2 md:gap-6">
        {!isHomePage && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="h-9 w-9"
          >
            <ChevronLeft className="h-6 w-6" />
            <span className="sr-only">Back</span>
          </Button>
        )}
        <div className={cn('flex items-center gap-6', { 'pl-2': !isHomePage })}>
          <Link href="/" className="flex items-center gap-2">
            <Bus className="h-7 w-7 text-primary" />
            <span className="text-2xl font-bold text-slate-800">
              {t('header.title')}
            </span>
          </Link>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <nav className="hidden items-center gap-6 lg:flex">
          <Button
            variant="link"
            className="text-base font-medium text-slate-700"
            asChild
          >
            <Link href="/live-tracking">
              <Map className="mr-2 h-5 w-5" /> {t('header.live_tracking')}
            </Link>
          </Button>
        </nav>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="hidden rounded-full border-slate-300 text-base font-medium lg:inline-flex"
          >
            <div className="flex items-center">
              <User className="mr-2 h-5 w-5" /> {t('header.login_signup')}
            </div>
          </Button>
        </div>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
