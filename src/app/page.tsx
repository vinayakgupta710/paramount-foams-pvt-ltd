import { redirect } from 'next/navigation';

// Redirect bare `/` to the default locale.
// With localePrefix:'always', all locale pages live under /en, /hi, etc.
// The middleware handles locale detection for subsequent navigations.
export default function RootPage() {
  redirect('/en');
}
