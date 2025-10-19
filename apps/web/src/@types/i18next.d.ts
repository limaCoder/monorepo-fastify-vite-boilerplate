import { type DictionaryPath } from '@/i18n/locales/types';

declare module 'i18next' {
  interface TFunction {
    (key: DictionaryPath, options?: { count: unknown }): string;
  }
}
