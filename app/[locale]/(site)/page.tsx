import Portfolio from '@/components/Portfolio';

export default async function LocalePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <Portfolio locale={locale as 'en' | 'ar'} />;
}
