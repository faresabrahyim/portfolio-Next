'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { projects } from '@/data/projects';

type Locale = 'en' | 'ar';
type Project = (typeof projects.en)[number] | (typeof projects.ar)[number];

type Labels = {
  kicker: string;
  title: string;
  description: string;
  details: string;
  live: string;
  scroll: string;
  count: string;
};

export default function ProjectScroller({ locale, labels }: { locale: Locale; labels: Labels }) {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<Array<HTMLElement | null>>([]);
  const [active, setActive] = useState(0);
  const [revealed, setRevealed] = useState<Set<number>>(() => new Set([0]));
  const items = useMemo<Project[]>(() => {
    const list = [...projects[locale]] as Project[];
    const featuredIndex = list.findIndex(project => project.slug === 'meridian');
    if (featuredIndex > 0) list.unshift(...list.splice(featuredIndex, 1));
    return list;
  }, [locale]);

  const goTo = (index: number) => {
    const nextIndex = Math.max(0, Math.min(items.length - 1, index));
    slidesRef.current[nextIndex]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  useEffect(() => {
    const showcase = showcaseRef.current;
    if (!showcase) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting || entry.intersectionRatio < .14) return;
        const index = slidesRef.current.indexOf(entry.target as HTMLElement);
        if (index < 0) return;
        setRevealed(previous => {
          if (previous.has(index)) return previous;
          const next = new Set(previous);
          next.add(index);
          return next;
        });
      });
      const centerEntry = entries.filter(entry => entry.isIntersecting && entry.intersectionRatio >= .2)
        .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
      if (centerEntry) {
        const index = slidesRef.current.indexOf(centerEntry.target as HTMLElement);
        if (index >= 0) setActive(index);
      }
    }, { threshold: [.2, .42, .62], rootMargin: '-12% 0px -18% 0px' });
    slidesRef.current.forEach(slide => slide && observer.observe(slide));
    return () => observer.disconnect();
  }, [items.length]);

  const number = (value: number) => String(value).padStart(2, '0').replace(/\d/g, digit => locale === 'ar' ? '٠١٢٣٤٥٦٧٨٩'[Number(digit)] : digit);
  const nextLabel = locale === 'ar' ? 'المشروع التالي' : 'Next project';
  const previousLabel = locale === 'ar' ? 'المشروع السابق' : 'Previous project';
  const DirectionIcon = locale === 'ar' ? ArrowLeft : ArrowRight;
  const PreviousIcon = locale === 'ar' ? ArrowRight : ArrowLeft;

  return <div className="project-showcase" ref={showcaseRef} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
    <aside className="project-showcase-aside">
      <div className="project-showcase-index">{number(active + 1)}</div>
      <span className="section-kicker">{labels.kicker}</span>
      <h2>{labels.title}</h2>
      <p className="project-showcase-description">{labels.description}</p>
      <div className="project-showcase-count"><span>{number(items.length)}</span><span>{labels.count}</span></div>
      <div className="project-aside-current" aria-live="polite">
        <span>{number(active + 1)} / {number(items.length)}</span>
        <strong>{items[active]?.name}</strong>
      </div>
      <div className="project-aside-progress" aria-label={`${active + 1} / ${items.length}`}>
        <i style={{ transform: `scaleX(${(active + 1) / items.length})` }}/>
      </div>
      <div className="project-aside-nav">
        <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label={previousLabel}><PreviousIcon size={17}/></button>
        <span><ArrowDown size={14}/>{labels.scroll}</span>
        <button type="button" onClick={() => goTo(active + 1)} disabled={active === items.length - 1} aria-label={nextLabel}><DirectionIcon size={17}/></button>
      </div>
    </aside>

    <div className="project-rail" dir="ltr" aria-label={locale === 'ar' ? 'معرض المشاريع' : 'Selected projects'}>
      {items.map((project, index) => <article className={`project-slide${active === index ? ' is-project-active' : ''}${revealed.has(index) ? ' is-project-revealed' : ''}`} key={project.slug} ref={node => { slidesRef.current[index] = node; }} aria-label={`${number(index + 1)} of ${items.length}: ${project.name}`}>
        <div className={`project-slide-art ${project.art}`}>
          <div className="project-slide-art-glow" aria-hidden="true"/>
          <div className="project-slide-image-frame"><img src={project.image} alt={`${project.name} project preview`} loading={index < 2 ? 'eager' : 'lazy'}/></div>
          <div className="project-slide-image-label"><span>{number(index + 1)}</span><span>{project.projectType}</span></div>
          <div className="project-slide-art-caption" aria-hidden="true"><span>FARES IBRAHYIM</span><i/></div>
        </div>
        <div className="project-slide-copy" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
          <div className="project-slide-meta"><span>{project.category}</span><span>{project.projectType}</span></div>
          <h3>{project.name}</h3>
          <p className="project-slide-desc">{project.desc}</p>
          <div className="project-slide-footer">
            <div className="project-slide-tags">{project.tags.slice(0, 5).map(tag => <span key={tag}>{tag}</span>)}</div>
            <div className="project-slide-actions">
              <Link className="project-slide-action project-slide-action-primary" href={`/${locale}/projects/${project.slug}`}>{labels.details}<ArrowUpRight size={16}/></Link>
              {project.liveUrl && <a className="project-slide-action" href={project.liveUrl} target="_blank" rel="noreferrer">{labels.live}<ExternalLink size={15}/></a>}
            </div>
          </div>
        </div>
      </article>)}
    </div>
  </div>;
}
