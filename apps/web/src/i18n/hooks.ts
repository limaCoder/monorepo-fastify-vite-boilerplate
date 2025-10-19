import { useTranslation as useTranslationBase } from 'react-i18next';
import type { SupportedLanguages } from './config';

export function useTranslation() {
  const { t, i18n } = useTranslationBase('translation');

  const changeLanguage = async (lng: SupportedLanguages) => {
    await i18n.changeLanguage(lng);
  };

  return {
    t,
    i18n,
    changeLanguage,
    currentLanguage: i18n.language as SupportedLanguages,
  };
}
