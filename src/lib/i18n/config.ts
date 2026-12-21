export const LOCALE_COOKIE = 'agents61_locale';

export const LOCALES = [
  { code: 'en', label: 'English', nativeLabel: 'English', lang: 'en-US' },
  { code: 'zh-CN', label: 'Chinese (Simplified)', nativeLabel: '简体中文', lang: 'zh-CN' },
  { code: 'zh-TW', label: 'Chinese (Traditional)', nativeLabel: '繁體中文', lang: 'zh-TW' },
  { code: 'ja', label: 'Japanese', nativeLabel: '日本語', lang: 'ja-JP' },
  { code: 'ko', label: 'Korean', nativeLabel: '한국어', lang: 'ko-KR' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español', lang: 'es-ES' },
  { code: 'fr', label: 'French', nativeLabel: 'Français', lang: 'fr-FR' },
  { code: 'de', label: 'German', nativeLabel: 'Deutsch', lang: 'de-DE' },
  { code: 'pt-BR', label: 'Portuguese (Brazil)', nativeLabel: 'Português', lang: 'pt-BR' },
] as const;

export type LocaleCode = (typeof LOCALES)[number]['code'];

export const DEFAULT_LOCALE: LocaleCode = 'en';

export function isLocale(value: string | null | undefined): value is LocaleCode {
  return Boolean(value && LOCALES.some((locale) => locale.code === value));
}

export function localeByCode(code: LocaleCode) {
  return LOCALES.find((locale) => locale.code === code) ?? LOCALES[0];
}
