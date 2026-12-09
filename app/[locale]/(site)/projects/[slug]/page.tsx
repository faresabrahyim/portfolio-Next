import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ProjectDetail from '@/components/ProjectDetail';
import { projects } from '@/data/projects';

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = params.locale as 'en' | 'ar';
  return projects[locale].map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== 'en' && locale !== 'ar') return {};
  const project = projects[locale].find(item => item.slug === slug);
  return project ? { title: `${project.name} — Fares Ibrahyim`, description: project.desc } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (locale !== 'en' && locale !== 'ar') notFound();
  const project = projects[locale].find(item => item.slug === slug);
  if (!project) notFound();
  return <ProjectDetail locale={locale} project={project} />;
}
