import { createNavigation } from 'next-intl/navigation';

export const { Link, redirect, usePathname, useRouter } = createNavigation({
  locales: ['en', 'hi', 'zh-Hans', 'zh-Hant'] as const,
  defaultLocale: 'en',
  localePrefix: 'always',
});
