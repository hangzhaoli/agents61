'use client';

import { Globe2 } from 'lucide-react';
import { useEffect, useSyncExternalStore } from 'react';
import { DEFAULT_LOCALE, isLocale, LOCALE_COOKIE, LOCALES, type LocaleCode } from '@/lib/i18n/config';

function readLocale(): LocaleCode {
  if (typeof document === 'undefined') return DEFAULT_LOCALE;
  const match = document.cookie.match(new RegExp(`(?:^|; )${LOCALE_COOKIE}=([^;]*)`));
  const value = match ? decodeURIComponent(match[1]) : '';
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export function useLocale(): LocaleCode {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener('agents61:locale', onChange);
      return () => window.removeEventListener('agents61:locale', onChange);
    },
    readLocale,
    () => DEFAULT_LOCALE,
  );
}

export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();

  useEffect(() => {
    const language = LOCALES.find((item) => item.code === locale)?.lang ?? 'en-US';
    document.documentElement.lang = language;
  }, [locale]);

  function change(value: string) {
    if (!isLocale(value)) return;
    const item = LOCALES.find((entry) => entry.code === value);
    document.cookie = `${LOCALE_COOKIE}=${encodeURIComponent(value)}; Path=/; Max-Age=31536000; SameSite=Lax`;
    if (item) document.documentElement.lang = item.lang;
    window.dispatchEvent(new CustomEvent('agents61:locale', { detail: value }));
  }

  return (
    <label
      className={
        compact
          ? 'inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-600'
          : 'inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-600'
      }
      title="Language"
    >
      <Globe2 className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} strokeWidth={1.8} aria-hidden="true" />
      <span className="sr-only">Language</span>
      <select
        value={locale}
        onChange={(event) => change(event.target.value)}
        className="max-w-[8.5rem] cursor-pointer bg-transparent font-medium outline-none"
        aria-label="Language"
      >
        {LOCALES.map((item) => (
          <option key={item.code} value={item.code}>
            {item.nativeLabel}
          </option>
        ))}
      </select>
    </label>
  );
}
