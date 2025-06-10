import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

// Import translation files
import enCommon from '../locales/en/common.json';
import esCommon from '../locales/es/common.json';
import zhCommon from '../locales/zh/common.json';
import hiCommon from '../locales/hi/common.json';
import arCommon from '../locales/ar/common.json';

// Language resources
const resources = {
  en: { common: enCommon },
  es: { common: esCommon },
  zh: { common: zhCommon },
  hi: { common: hiCommon },
  ar: { common: arCommon },
};

// Language mapping for locale detection
const languageMap: { [key: string]: string } = {
  en: 'en',
  'en-US': 'en',
  'en-GB': 'en',
  es: 'es',
  'es-ES': 'es',
  'es-MX': 'es',
  zh: 'zh',
  'zh-CN': 'zh',
  'zh-TW': 'zh',
  hi: 'hi',
  'hi-IN': 'hi',
  ar: 'ar',
  'ar-SA': 'ar',
  'ar-EG': 'ar',
};

// Get device language with fallback
const getDeviceLanguage = (): string => {
  const deviceLanguage = Localization.getLocales()[0]?.languageTag || Localization.locale;
  return languageMap[deviceLanguage] || languageMap[deviceLanguage.split('-')[0]] || 'en';
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getDeviceLanguage(),
    fallbackLng: 'en',
    defaultNS: 'common',
    ns: ['common'],
    
    interpolation: {
      escapeValue: false,
    },
    
    react: {
      useSuspense: false,
    },
  });

export default i18n; 