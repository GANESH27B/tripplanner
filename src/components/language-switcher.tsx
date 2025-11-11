'use client';

import { Languages } from 'lucide-react';

import { useTranslation } from '@/lib/i18n.tsx';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { buttonVariants } from './ui/button';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useTranslation();

  return (
    <Select
      value={language}
      onValueChange={(value) => setLanguage(value as 'en' | 'hi' | 'ta' | 'te')}
    >
      <SelectTrigger
        className={cn(
          buttonVariants({ variant: 'ghost', size: 'icon' }),
          'h-8 w-8'
        )}
      >
        <Languages className="h-4 w-4" />
        <span className="sr-only">Change Language</span>
      </SelectTrigger>
      <SelectContent align="end">
        <SelectItem value="en">English</SelectItem>
        <SelectItem value="hi">हिन्दी</SelectItem>
        <SelectItem value="ta">தமிழ்</SelectItem>
        <SelectItem value="te">తెలుగు</SelectItem>
      </SelectContent>
    </Select>
  );
}
