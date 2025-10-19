import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import pt from './locales/pt/translation.json';
import en from './locales/en/translation.json';

export const supportedLngs = ['pt', 'en'] as const;
export type SupportedLanguages = (typeof supportedLngs)[number];

const resources = {
  pt: { translation: pt },
  en: { translation: en },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    supportedLngs,
    fallbackLng: 'en',
    defaultNS: 'translation',
    lng: 'en',
    detection: {
      order: ['path', 'querystring', 'cookie', 'localStorage', 'navigator'],
      lookupFromPathIndex: 0,
      caches: ['cookie', 'localStorage'],
      cookieMinutes: 160,
      cookieDomain: window.location.hostname,
    },
    interpolation: {
      escapeValue: false,
    },
    pluralSeparator: '_',
    keySeparator: '.',
    compatibilityJSON: 'v4',
  });

export default i18n;
