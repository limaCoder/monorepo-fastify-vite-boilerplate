import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { supportedLngs } from '@/i18n/config';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { localeNames } from './data';
import { type PropsWithClassName } from '@/types/props-with-classname';
import { cn } from '@/lib/utils';

export function LocaleSwitcher({ className }: PropsWithClassName) {
  const { i18n, t } = useTranslation();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className={cn('gap-2', className)}
          aria-label={t('localeSwitcher.label')}
        >
          <span className="font-medium">
            {localeNames[i18n.language as keyof typeof localeNames]?.flag}{' '}
            {localeNames[i18n.language as keyof typeof localeNames]?.name}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[180px]">
        {supportedLngs.map(locale => (
          <DropdownMenuItem
            key={locale}
            className="gap-2"
            onClick={() => i18n.changeLanguage(locale)}
          >
            <span className="text-lg">{localeNames[locale].flag}</span>
            <span className="flex-1">{localeNames[locale].name}</span>
            {locale === i18n.language && <Check className="h-4 w-4 text-emerald-600" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
