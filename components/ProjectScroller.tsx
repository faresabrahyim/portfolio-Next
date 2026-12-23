'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, ExternalLink } from 'lucide-react';
import { projects } from '@/data/projects';

type Locale = 'en' | 'ar';
type Project = (typeof projects.en)[number] | (typeof projects.ar)[number];

export default function ProjectScroller({ locale, labels }: { locale: Locale; labels: { details: string; live: string; scroll: string } }) {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<Array<HTMLElement | null>>([]);
  const wheelLockRef = useRef(0);
  const [active, setActive] = useState(0);
  const items = useMemo<Project[]>(() => {
    const list = [...projects[locale]] as Project[];
    const watchIndex = list.findIndex(project => project.slug === 'athena');
    if (watchIndex > 0) list.unshift(...list.splice(watchIndex, 1));
    return list;
  }, [locale]);

  const goTo = (index: number) => {
    if (!railRef.current) return;
    const nextIndex = Math.max(0, Math.min(items.length - 1, index));
    slidesRef.current[nextIndex]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActive(nextIndex);
  };

  useEffect(() => {
    const showcase = showcaseRef.current;
    const rail = railRef.current;
    if (!showcase || !rail) return;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 18) return;
      const first = slidesRef.current[0];
      if (!first) return;
      const beforeShowcase = window.scrollY < first.getBoundingClientRect().top + window.scrollY - 45;
      const current = beforeShowcase ? -1 : slidesRef.current.reduce((last, slide, index) => {
        if (slide && slide.getBoundingClientRect().top <= 100) return index;
        return last;
      }, -1);
      const next = current + (event.deltaY > 0 ? 1 : -1);
      if (next < 0 || next >= items.length) return;
      event.preventDefault();
      if (performance.now() - wheelLockRef.current < 720) return;
      wheelLockRef.current = performance.now();
      goTo(next);
    };
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio >= .35) {
        const index = slidesRef.current.indexOf(entry.target as HTMLElement);
        if (index >= 0) setActive(index);
      }
    }), { threshold: [.35, .55, .75], rootMargin: '-8% 0px -8% 0px' });
    slidesRef.current.forEach(slide => slide && observer.observe(slide));
    showcase.addEventListener('wheel', onWheel, { passive: false });
    return () => { showcase.removeEventListener('wheel', onWheel); observer.disconnect(); };
  }, [items.length]);

  return <div className="project-showcase fade-up" ref={showcaseRef}>
    <div className="project-showcase-top"><span>{locale === 'ar' ? 'تجربة المشاريع' : 'PROJECT EXPERIENCE'}</span><span>{locale === 'ar' ? 'اسحب للانتقال بين المشاريع' : 'SCROLL TO EXPLORE'}</span></div>
    <div className="project-rail" ref={railRef} dir="ltr" aria-label={locale === 'ar' ? 'معرض المشاريع' : 'Project showcase'}>
      {items.map((project, index) => <article className={`project-slide${active === index ? ' is-project-active' : ''}`} key={project.slug} ref={node => { slidesRef.current[index] = node; }} aria-label={`${index + 1} of ${items.length}: ${project.name}`}>
        <div className={`project-slide-art ${project.art}`} style={{ '--slide-index': index } as CSSProperties}>
          <div className="project-slide-orbit" aria-hidden="true"/>
          <div className="project-slide-image-frame"><img src={project.image} alt={`${project.name} project preview`} loading={index < 2 ? 'eager' : 'lazy'}/></div>
          <div className="project-slide-image-label"><span>{project.n}</span><span>{project.projectType}</span></div>
          <div className="project-slide-actions">
            <Link className="project-slide-action project-slide-action-primary" href={`/${locale}/projects/${project.slug}`}>{labels.details}<ArrowUpRight size={16}/></Link>
            {project.liveUrl && <a className="project-slide-action" href={project.liveUrl} target="_blank" rel="noreferrer">{labels.live}<ExternalLink size={15}/></a>}
          </div>
        </div>
        <div className="project-slide-copy" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
          <div className="project-slide-counter"><span>{String(index + 1).padStart(2, '0')}</span><i/><span>{String(items.length).padStart(2, '0')}</span></div>
          <div className="project-slide-kicker">{project.category} <span>·</span> {project.projectType}</div>
          <h3>{project.name}</h3>
          <p className="project-slide-desc">{project.desc}</p>
          <div className="project-slide-tags">{project.tags.slice(0, 5).map(tag => <span key={tag}>{tag}</span>)}</div>
          <div className="project-slide-hint"><ArrowDown size={15}/><span>{labels.scroll}</span></div>
          <div className="project-slide-controls"><button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label={locale === 'ar' ? 'المشروع السابق' : 'Previous project'}>↑</button><button type="button" onClick={() => goTo(active + 1)} disabled={active === items.length - 1} aria-label={locale === 'ar' ? 'المشروع التالي' : 'Next project'}>↓</button></div>
        </div>
      </article>)}
    </div>
    <div className="project-showcase-progress" aria-label={`${active + 1} / ${items.length}`}><span>{String(active + 1).padStart(2, '0')}</span><div><i style={{ transform: `scaleX(${(active + 1) / items.length})` }}/></div><span>{String(items.length).padStart(2, '0')}</span></div>
  </div>;
}
