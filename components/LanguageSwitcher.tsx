'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import type { Locale } from '@/types';

const locales: Locale[] = ['uz', 'ru', 'en'];

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleChange = (newLocale: Locale) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div>
      {locales.map((l) => (
        <button
          key={l}
          onClick={() => handleChange(l)}
          disabled={l === locale}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
