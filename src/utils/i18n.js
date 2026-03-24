import i18n from 'i18next';
import {initReactI18next} from "react-i18next";
import * as Localization from 'expo-localization';
import en from '@translations/en.json';
import es from '@translations/es.json';
import defaultLang from "@utils/defaultLang";

i18n.use(initReactI18next).init({
    compatibilityJSON: 'v3',
    lng: defaultLang,
    fallbackLng:  defaultLang,
    resources: {
        en: en,
        es: es,
    },
    interpolation: {
        escapeValue: false
    }
});

i18n.locale=Localization.locale;
i18n.fallbacks=true;

export default i18n;
