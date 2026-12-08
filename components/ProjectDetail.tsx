'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, ExternalLink, Github, Moon, Sun } from 'lucide-react';
import { projects } from '@/data/projects';

const PortfolioScene = dynamic(() => import('@/components/PortfolioScene'), { ssr: false, loading: () => null });

type Locale = 'ar' | 'en';
type Project = (typeof projects)[Locale][number];

const labels = {
  en: { back: 'Back to selected work', case: 'Project case study', overview: 'Overview', challenge: 'The challenge', solution: 'The approach', role: 'Role', type: 'Type', stack: 'Built with', live: 'Live demo', source: 'View source on GitHub', next: 'Next project', all: 'All projects', contact: 'Have a project in mind?', contactText: 'Let’s create something useful and memorable together.', start: 'Start a conversation', preview: 'Project preview' },
  ar: { back: 'العودة إلى الأعمال', case: 'دراسة حالة المشروع', overview: 'عن المشروع', challenge: 'التحدي', solution: 'الحل', role: 'الدور', type: 'النوع', stack: 'التقنيات المستخدمة', live: 'شاهد المشروع مباشرًا', source: 'شاهد الكود على GitHub', next: 'المشروع التالي', all: 'كل المشاريع', contact: 'لديك مشروع في ذهنك؟', contactText: 'لنصنع معًا تجربة مفيدة ولا تُنسى.', start: 'ابدأ محادثة', preview: 'معاينة المشروع' },
};

export default function ProjectDetail({ locale, project }: { locale: Locale; project: Project }) {
  const t = labels[locale];
  const [dark, setDark] = useState(true);
  const all = projects[locale];
  const index = all.findIndex(item => item.slug === project.slug);
  const next = all[(index + 1) % all.length];
  const total = rtlNumber(locale, all.length);
  useEffect(() => {
    const saved = localStorage.getItem('folio-theme');
    const isDark = saved ? saved === 'dark' : !window.matchMedia('(prefers-color-scheme: light)').matches;
    setDark(isDark);
    document.body.dataset.theme = isDark ? 'dark' : 'light';
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
    }), { threshold: .12 });
    document.querySelectorAll('.fade-up').forEach(item => revealObserver.observe(item));
    const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      entry.target.classList.toggle('is-3d-active', entry.isIntersecting);
    }), { rootMargin: '-20% 0px -20% 0px', threshold: 0.01 });
    document.querySelectorAll<HTMLElement>('.detail-hero, .detail-facts, .detail-story, .next-project, .detail-contact').forEach((panel, index) => {
      panel.classList.add('scroll-3d-panel');
      panel.style.setProperty('--scene-tilt', index % 2 ? '-10deg' : '10deg');
      sectionObserver.observe(panel);
    });
    return () => { revealObserver.disconnect(); sectionObserver.disconnect(); };
  }, []);
  const toggleTheme = () => {
    const value = !dark;
    setDark(value);
    document.body.dataset.theme = value ? 'dark' : 'light';
    document.documentElement.dataset.theme = value ? 'dark' : 'light';
    localStorage.setItem('folio-theme', value ? 'dark' : 'light');
  };
  const rtl = locale === 'ar';
  return <><PortfolioScene/><main className="project-detail" dir={rtl ? 'rtl' : 'ltr'}>
    <div className="container">
      <header className="topbar detail-topbar">
        <Link className="brand" href={`/${locale}`}><span className="brand-mark">F.</span><span>Fares Abrahyim</span></Link>
        <div className="detail-head-actions">
          <Link className="back-link" href={`/${locale}#projects`}>{rtl ? <ArrowRight size={16}/> : <ArrowLeft size={16}/>} {t.back}</Link>
          <button className="icon-button" onClick={toggleTheme} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>{dark ? <Sun size={16}/> : <Moon size={16}/>}</button>
          <Link className="lang-button" href={`/${rtl ? 'en' : 'ar'}/projects/${project.slug}`}>{rtl ? 'EN' : 'عربي'}</Link>
        </div>
      </header>
      <section className="detail-hero">
        <div className="detail-intro fade-up"><div className="eyebrow"><span className="dot"/>{t.case} · {project.n}</div><h1>{project.name}</h1><p className="intro">{project.desc}</p><div className="tags detail-tags">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div><div className="detail-cta-row">{project.liveUrl && <a className="button primary" href={project.liveUrl} target="_blank" rel="noreferrer">{t.live}<ExternalLink size={15}/></a>}{project.githubUrl && <a className={`button ${project.liveUrl ? '' : 'primary'}`} href={project.githubUrl} target="_blank" rel="noreferrer">{t.source}<Github size={15}/></a>}</div></div>
        <div className={`detail-cover ${project.art} fade-up`}><div className="cover-glow"/><img src={project.image} alt={`${t.preview}: ${project.name}`} /><span className="cover-index">{project.n} / {total}</span></div>
      </section>
      <section className="detail-facts fade-up"><div><span>{t.role}</span><strong>{project.role}</strong></div><div><span>{t.type}</span><strong>{project.projectType}</strong></div><div><span>{t.stack}</span><div className="tags">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div></section>
      <section className="detail-story"><article className="story-main fade-up"><span className="section-kicker">{t.overview}</span><h2>{project.name}</h2><p>{project.overview}</p><div className="story-image"><img src={project.image} alt={`${t.preview}: ${project.name}`} loading="lazy" /></div></article><aside className="story-aside"><div className="story-note fade-up"><span className="story-number">01</span><h3>{t.challenge}</h3><p>{project.challenge}</p></div><div className="story-note fade-up"><span className="story-number">02</span><h3>{t.solution}</h3><p>{project.solution}</p></div><div className="stack-card fade-up"><div className="service-icon"><Code2 size={18}/></div><h3>{t.stack}</h3><div className="tags">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div></aside></section>
      <Link className={`next-project ${next.art}`} href={`/${locale}/projects/${next.slug}`}><div><span>{t.next}</span><h2>{next.name}</h2></div><span className="next-icon">{rtl ? <ArrowLeft size={22}/> : <ArrowUpRight size={22}/>}</span></Link>
      <section className="detail-contact"><div><span className="section-kicker">{t.contact}</span><h2>{t.contactText}</h2></div><a className="button primary" href="mailto:faresabrahyim@gmail.com">{t.start}<ArrowUpRight size={16}/></a></section>
      <footer className="footer"><span>© 2026 Fares Abrahyim · Designed & built with care</span><Link className="text-link" href={`/${locale}#projects`}>{t.all}</Link></footer>
    </div>
  </main></>;
}

function rtlNumber(locale: Locale, value: number) {
  return String(value).padStart(2, '0').replace(/\d/g, digit => locale === 'ar' ? '٠١٢٣٤٥٦٧٨٩'[Number(digit)] : digit);
}

