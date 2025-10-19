import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useTranslation } from '@/i18n/hooks';

function useThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { t } = useTranslation();
  useEffect(() => {
    setMounted(true);
  }, []);

  const getThemeIcon = () => {
    if (!mounted) return <Monitor className="h-4 w-4" />;

    switch (theme) {
      case 'dark':
        return <Moon className="h-4 w-4" />;
      case 'light':
        return <Sun className="h-4 w-4" />;
      default:
        return <Monitor className="h-4 w-4" />;
    }
  };

  const getThemeText = () => {
    if (!mounted) return t('theme.default');

    switch (theme) {
      case 'dark':
        return t('theme.dark');
      case 'light':
        return t('theme.light');
      default:
        return t('theme.default');
    }
  };

  return {
    theme,
    setTheme,
    getThemeIcon,
    getThemeText,
    mounted,
  };
}

export { useThemeSwitcher };
