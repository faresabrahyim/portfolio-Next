import { notFound } from 'next/navigation';
export function generateStaticParams() { return [{ locale: 'en' }, { locale: 'ar' }]; }
export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!['en', 'ar'].includes(locale)) notFound();
  return <div data-locale={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>{children}</div>;
}
