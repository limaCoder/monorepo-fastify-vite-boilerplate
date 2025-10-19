import { useEffect, type PropsWithChildren } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { supportedLngs, type SupportedLanguages } from './config';
import { useTranslation } from 'react-i18next';

export function LanguageProvider({ children }: PropsWithChildren) {
  const location = useLocation();
  const navigate = useNavigate();
  const { i18n } = useTranslation();

  useEffect(() => {
    const segments = location.pathname.split('/').filter(Boolean);
    const firstSegment = segments[0];
    const hasValidLang = firstSegment && supportedLngs.includes(firstSegment as SupportedLanguages);

    if (location.pathname === '/' || !hasValidLang) {
      const currentLang = i18n.language || 'en';
      const pathWithoutLang = !hasValidLang ? location.pathname : '';
      const newPathname = `/${currentLang}${pathWithoutLang}`;
      navigate(newPathname + location.search + location.hash, {
        replace: true,
      });
    } else if (firstSegment !== i18n.language) {
      i18n.changeLanguage(firstSegment);
    }
  }, [location.pathname, location.hash, location.search, i18n, navigate]);

  useEffect(() => {
    const handleLanguageChanged = (newLang: string) => {
      const segments = location.pathname.split('/').filter(Boolean);
      const firstSegment = segments[0];

      if (supportedLngs.includes(firstSegment as SupportedLanguages)) {
        const restOfPath = segments.slice(1).join('/');
        const newPathname = `/${newLang}${restOfPath ? `/${restOfPath}` : ''}`;
        navigate(newPathname + location.search + location.hash, {
          replace: true,
        });
      }
    };

    i18n.on('languageChanged', handleLanguageChanged);

    return () => {
      i18n.off('languageChanged', handleLanguageChanged);
    };
  }, [i18n, location.pathname, location.hash, location.search, navigate]);

  return <>{children}</>;
}
