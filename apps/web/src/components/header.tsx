/* import { useTheme } from 'next-themes';
import { useTranslation } from '@/i18n/hooks'; */
import { LocaleSwitcher } from './LocaleSwitcher';
import { ThemeSwitcher } from './ThemeSwitcher';
import { cn } from '@/lib/utils';
import { type PropsWithClassName } from '@/types/props-with-classname';

export function Header({ className }: PropsWithClassName) {
  /* const { theme } = useTheme();
  const { t } = useTranslation();

  const logoTheme = theme === 'dark' ? '/assets/brand/logo-white.svg' : '/assets/brand/logo.svg'; */

  return (
    <header
      className={cn(
        'sticky top-3 px-4 z-50 w-full rounded-lg bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 max-[400px]:pb-8',
        className,
      )}
    >
      <div className="flex flex-col min-[400px]:flex-row h-16 items-center justify-between gap-4">
        {/* TODO: Add logo */}
        {/* <div className="flex items-center">
          <a href="/" className="flex items-center space-x-2 transition-opacity hover:opacity-80">
            <img src={logoTheme} alt={t('header.alt')} className="h-10 w-auto" />
          </a>
        </div> */}

        <div className="flex items-center space-x-3">
          <ThemeSwitcher />
          <LocaleSwitcher />
        </div>
      </div>
    </header>
  );
}
