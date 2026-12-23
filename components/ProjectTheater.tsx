'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github, Play } from 'lucide-react';

type Project = {
  slug: string;
  name: string;
  desc: string;
  category: string;
  n?: string;
  tags: readonly string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
};

type Labels = {
  kicker: string; title: string; desc: string; live: string; details: string;
  source: string; previous: string; next: string; select: string;
};

export default function ProjectTheater({ projects, locale, labels }: { projects: readonly Project[]; locale: 'ar' | 'en'; labels: Labels }) {
  const [selectedIndex, setSelectedIndex] = useState(Math.max(0, projects.findIndex(project => project.liveUrl)));
  const selected = projects[selectedIndex];
  const rtl = locale === 'ar';
  const PreviousIcon = rtl ? ArrowRight : ArrowLeft;
  const NextIcon = rtl ? ArrowLeft : ArrowRight;

  const move = (direction: -1 | 1) => setSelectedIndex(index => (index + direction + projects.length) % projects.length);

  return <div className="project-theater" dir={rtl ? 'rtl' : 'ltr'}>
    <div className="theater-intro">
      <div><span className="section-kicker">{labels.kicker}</span><h3>{labels.title}</h3></div>
      <p>{labels.desc}</p>
    </div>
    <div className="theater-layout">
      <div className="theater-console" aria-live="polite">
        <div className="theater-topbar"><span><i/><i/><i/></span><span>FARES STUDIO <b>•</b> 2026</span><span className="theater-status"><Play size={10} fill="currentColor"/> PLAYING</span></div>
        <div className="theater-screen-frame">
          <div className="theater-screen" key={selected.slug}>
            <img src={selected.image} alt={selected.name} loading="lazy"/>
            <div className="theater-screen-glass"/>
            <div className="theater-screen-label"><span>{selected.n ?? String(selectedIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span><strong>{selected.name}</strong></div>
          </div>
        </div>
        <div className="theater-controls"><span className="theater-speaker-lines"/><button type="button" onClick={() => move(-1)} aria-label={labels.previous}><PreviousIcon size={17}/></button><button type="button" onClick={() => move(1)} aria-label={labels.next}><NextIcon size={17}/></button><span className="theater-power"><i/></span></div>
        <div className="theater-stand"/>
      </div>
      <div className="theater-info" key={`info-${selected.slug}`}>
        <span className="theater-index">PROJECT {String(selectedIndex + 1).padStart(2, '0')} <i>—</i> {selected.category}</span>
        <h4>{selected.name}</h4>
        <p>{selected.desc}</p>
        <div className="theater-tags">{selected.tags.slice(0, 5).map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
        <div className="theater-actions">
          <Link className="button primary" href={`/${locale}/projects/${selected.slug}`}>{labels.details}<ArrowUpRight size={15}/></Link>
          {selected.liveUrl && <a className="button theater-live-button" href={selected.liveUrl} target="_blank" rel="noreferrer">{labels.live}<ExternalLink size={14}/></a>}
          {selected.githubUrl && <a className="theater-source" href={selected.githubUrl} target="_blank" rel="noreferrer" aria-label={labels.source}><Github size={17}/></a>}
        </div>
      </div>
    </div>
    <div className="theater-selector" role="group" aria-label={rtl ? 'اختيار مشروع' : 'Choose a project'}>
      {projects.map((project, index) => <button key={project.slug} type="button" className={index === selectedIndex ? 'active' : ''} onClick={() => setSelectedIndex(index)} aria-pressed={index === selectedIndex} aria-label={`${labels.select}: ${project.name}`}><span>{project.n ?? String(index + 1).padStart(2, '0')}</span>{project.name}</button>)}
    </div>
  </div>;
}

