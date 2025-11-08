'use client';

import { Languages } from 'lucide-react';

import { useTranslation } from '@/lib/i18n.tsx';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from './ui/button';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useTranslation();

  return (
    <Select
      value={language}
      onValueChange={(value) => setLanguage(value as 'en' | 'hi')}
    >
      <SelectTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Languages className="h-4 w-4" />
          <span className="sr-only">Change Language</span>
        </Button>
      </SelectTrigger>
      <SelectContent align="end">
        <SelectItem value="en">English</SelectItem>
        <SelectItem value="hi">हिन्दी</SelectItem>
      </SelectContent>
    </Select>
  );
}
