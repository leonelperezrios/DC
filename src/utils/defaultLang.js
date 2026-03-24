import {NativeModules, Platform} from "react-native";

/**
 * Global settings for knows language of user phone.
 * @module utils/defaultLang
 */

const deviceLanguage =
    Platform.OS === 'ios'
        ? NativeModules.SettingsManager.settings.AppleLocale ||
        NativeModules.SettingsManager.settings.AppleLanguages[0] // iOS 13
        : NativeModules.I18nManager.localeIdentifier;

let defaultLang = deviceLanguage.substring(0,2);

export default defaultLang;