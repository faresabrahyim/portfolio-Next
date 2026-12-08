'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowDown, ArrowUpRight, Code2, Layers3, Moon, Sun, PenTool, Smartphone, Github, Linkedin, Mail, ExternalLink, MoveUpRight, Sparkles, Phone, Menu, X } from 'lucide-react';
import { projects } from '@/data/projects';
import PortraitStage from '@/components/PortraitStage';

const PortfolioScene = dynamic(() => import('@/components/PortfolioScene'), { ssr: false, loading: () => null });

const copy = {
  en: {
    nav: ['About', 'Projects', 'Skills', 'Education', 'Services', 'Contact'],
    eyebrow: 'IT Engineer · Junior React Frontend Developer',
    titleA: 'Building the', titleB: 'web,', titleC: 'with care', titleD: 'and curiosity.',
    intro: 'I’m Fares Abrahyim, an Information Technology engineer and junior frontend developer. I build responsive, user-friendly interfaces with React, JavaScript, and TypeScript.',
    work: 'Explore my work', contact: 'Let’s talk', projectCount: 'Featured projects', certificatesCount: 'Certificates', stack: 'Core technology', downloadCv: 'Download my CV', liveProject: 'Open live project', detailsProject: 'Project details',
    projectKicker: 'Selected work', projectTitle: 'A few things I’ve built.', projectDesc: 'A mix of product thinking, clean interfaces, and details that make the experience feel right.', allProjects: 'View all projects',
    skillsKicker: 'My toolkit', skillsTitle: 'The tools behind the craft.', skillsDesc: 'From the first wireframe to the final interaction, I use a focused toolkit to build reliable products that feel great to use.',
    educationKicker: 'Education & certificates', educationTitle: 'Learning, building, improving.', educationDesc: 'My IT background and hands-on learning shape how I approach frontend development.', education: 'Information Technology', university: 'Borg El Arab Technological University', certificateTitle: 'Certifications', certificates: ['Front-End Development · Route', 'AI with Python · Borg El Arab Technological University', 'Raspberry Pi · Borg El Arab Technological University'], languagesTitle: 'Languages', languages: ['Arabic · Native', 'English · Good'],
    servicesKicker: 'What I do', servicesTitle: 'From idea to interface.', servicesDesc: 'I build responsive frontend experiences and interactive user interfaces.',
    contactKicker: 'Have a good one?', contactTitle: 'Let’s make something worth using.', contactDesc: 'Have a project in mind or just want to say hello? My inbox is always open.', send: 'Start a conversation', rights: 'Designed & built with care',
    services: [
      ['Frontend development', 'Responsive, accessible interfaces built with modern frameworks and careful attention to detail.'],
      ['Interface design', 'Clear visual systems and practical interaction design that help products feel effortless.'],
      ['Motion & interaction', 'Purposeful animation that adds clarity, character, and a little joy to everyday flows.'],
    ],
  },
  ar: {
    nav: ['نبذة', 'المشاريع', 'المهارات', 'التعليم', 'الخدمات', 'تواصل'],
    eyebrow: 'مهندس تكنولوجيا معلومات · مطور React مبتدئ',
    titleA: 'أبني تجارب', titleB: 'ويب،', titleC: 'بشغف', titleD: 'واهتمام.',
    intro: 'أنا فارس أبرايهم، مهندس تكنولوجيا معلومات ومطور واجهات أمامية مبتدئ. أبني واجهات متجاوبة وسهلة الاستخدام باستخدام React وJavaScript وTypeScript.',
    work: 'شاهد أعمالي', contact: 'لنتحدث', projectCount: 'مشاريع مختارة', certificatesCount: 'شهادات', stack: 'تقنيتي الأساسية', downloadCv: 'حمّل سيرتي الذاتية', liveProject: 'افتح المشروع مباشرًا', detailsProject: 'تفاصيل المشروع',
    projectKicker: 'أعمال مختارة', projectTitle: 'بعض الأشياء التي بنيتها.', projectDesc: 'مزيج من التفكير في المنتج والواجهات النظيفة والتفاصيل التي تجعل التجربة متكاملة.', allProjects: 'كل المشاريع',
    skillsKicker: 'عدة العمل', skillsTitle: 'الأدوات وراء كل تجربة.', skillsDesc: 'من أول مخطط إلى آخر حركة، أستخدم مجموعة أدوات مركزة لبناء منتجات موثوقة وممتعة.',
    educationKicker: 'التعليم والشهادات', educationTitle: 'أتعلم وأبني وأتطور.', educationDesc: 'خلفيتي في تكنولوجيا المعلومات وتعلمي العملي يوجهان طريقتي في تطوير الواجهات.', education: 'تكنولوجيا المعلومات', university: 'جامعة برج العرب التكنولوجية', certificateTitle: 'الشهادات', certificates: ['تطوير الواجهات الأمامية · Route', 'الذكاء الاصطناعي باستخدام Python · جامعة برج العرب التكنولوجية', 'Raspberry Pi · جامعة برج العرب التكنولوجية'], languagesTitle: 'اللغات', languages: ['العربية · اللغة الأم', 'الإنجليزية · جيد'],
    servicesKicker: 'ماذا أقدم', servicesTitle: 'من الفكرة إلى الواجهة.', servicesDesc: 'أبني تجارب واجهات أمامية متجاوبة وتفاعلات واضحة للمستخدم.',
    contactKicker: 'هل لديك فكرة؟', contactTitle: 'لنصنع شيئًا يستحق الاستخدام.', contactDesc: 'هل لديك مشروع أو ترغب في إلقاء التحية؟ بريدي مفتوح دائمًا.', send: 'ابدأ محادثة', rights: 'صُمم ونُفذ بكل عناية',
    services: [
      ['تطوير الواجهات', 'واجهات متجاوبة وسهلة الوصول مبنية بأحدث التقنيات واهتمام بكل تفصيلة.'],
      ['تصميم التجارب', 'أنظمة بصرية واضحة وتفاعلات عملية تجعل استخدام المنتج سهلًا وطبيعيًا.'],
      ['الحركة والتفاعل', 'حركات مدروسة تضيف وضوحًا وشخصية ولمسة من المتعة للتجارب اليومية.'],
    ],
  },
};

const stack = ['React.js', 'JavaScript ES6+', 'TypeScript', 'HTML5', 'CSS3', 'React Router', 'React Hooks', 'Tailwind CSS', 'Bootstrap', 'Axios', 'React Hook Form', 'Zod', 'Vite', 'Git & GitHub'];
const orbit1 = ['JS', 'TS']; const orbit2 = ['⚛', 'RR']; const orbit3 = ['CSS', 'H5'];

export default function Portfolio({ locale }: { locale: 'en' | 'ar' }) {
  const t = copy[locale];
  const [dark, setDark] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem('folio-theme');
    const initialDark = saved ? saved === 'dark' : !window.matchMedia('(prefers-color-scheme: light)').matches;
    setDark(initialDark); document.body.dataset.theme = initialDark ? 'dark' : 'light';
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
    }), { threshold: .12 });
    document.querySelectorAll('.fade-up').forEach(el => revealObserver.observe(el));
    const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      entry.target.classList.toggle('is-3d-active', entry.isIntersecting);
    }), { rootMargin: '-20% 0px -20% 0px', threshold: 0.01 });
    document.querySelectorAll<HTMLElement>('.hero, .section, .project-card, .service, .background-card, .contact-box').forEach((panel, index) => {
      panel.classList.add('scroll-3d-panel');
      panel.style.setProperty('--scene-tilt', index % 2 ? '-10deg' : '10deg');
      sectionObserver.observe(panel);
    });
    return () => { revealObserver.disconnect(); sectionObserver.disconnect(); };
  }, []);
  const toggleTheme = () => { const value = !dark; setDark(value); document.body.dataset.theme = value ? 'dark' : 'light'; document.documentElement.dataset.theme = value ? 'dark' : 'light'; localStorage.setItem('folio-theme', value ? 'dark' : 'light'); };
  const switchLocale = () => { window.location.href = `/${locale === 'ar' ? 'en' : 'ar'}${window.location.hash}`; };
  const ids = ['about', 'projects', 'skills', 'background', 'services', 'contact'];
  return <><PortfolioScene/><main>
    <div className="container">
      <header className="topbar">
        <a className="brand" href={`/${locale}#about`}><span className="brand-mark">F.</span><span>Fares Abrahyim</span></a>
        <nav className={`nav${mobileMenuOpen ? ' nav-open' : ''}`} id="main-navigation" aria-label={locale === 'ar' ? 'التنقل' : 'Main navigation'}>{t.nav.map((item, i) => <a key={item} href={`#${ids[i]}`} onClick={() => setMobileMenuOpen(false)}>{item}</a>)}</nav>
        <div className="actions"><button className="mobile-menu-button" onClick={() => setMobileMenuOpen(open => !open)} aria-expanded={mobileMenuOpen} aria-controls="main-navigation" aria-label={mobileMenuOpen ? (locale === 'ar' ? 'إغلاق القائمة' : 'Close navigation menu') : (locale === 'ar' ? 'فتح القائمة' : 'Open navigation menu')}>{mobileMenuOpen ? <X size={17}/> : <Menu size={17}/>}</button><button className="icon-button" onClick={toggleTheme} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>{dark ? <Sun size={16}/> : <Moon size={16}/>}</button><button className="lang-button" onClick={switchLocale} aria-label={locale === 'ar' ? 'Switch language to English' : 'تغيير اللغة إلى العربية'}>{locale === 'ar' ? 'EN' : 'عربي'}</button></div>
      </header>
      <section className="hero" id="about">
        <div className="hero-copy"><div className="eyebrow hero-3d-label"><span className="dot"/>{t.eyebrow}</div><h1><span className="hero-3d-word">{t.titleA}</span><br/><em className="hero-3d-word">{t.titleB}</em> <span className="hero-3d-word">{t.titleC}</span><br/><span className="hero-3d-word">{t.titleD}</span></h1><p className="intro hero-3d-copy">{t.intro}</p><div className="hero-buttons"><a className="button primary" href="#projects">{t.work}<ArrowDown size={15}/></a><a className="button" href="/Fares-Abrahyim-CV.pdf" download>{t.downloadCv}<ExternalLink size={15}/></a></div><div className="metrics"><div className="metric"><strong>{String(projects[locale].length).padStart(2,'0').replace(/\d/g, digit => locale === 'ar' ? '٠١٢٣٤٥٦٧٨٩'[Number(digit)] : digit)}</strong><span>{t.projectCount}</span></div><div className="metric"><strong>03</strong><span>{t.certificatesCount}</span></div><div className="metric"><strong>React</strong><span>{t.stack}</span></div></div></div>
        <PortraitStage locale={locale}/>
      </section>
      <section className="section" id="projects"><div className="section-head fade-up"><div><div className="section-kicker">{t.projectKicker}</div><h2>{t.projectTitle}</h2></div><p className="section-sub">{t.projectDesc}</p></div><div className="project-grid">{projects[locale].map(p => <article className="project-card project-card-3d fade-up" key={p.slug} onPointerMove={event => { if (event.pointerType === 'touch') return; const rect = event.currentTarget.getBoundingClientRect(); const x = (event.clientX - rect.left) / rect.width; const y = (event.clientY - rect.top) / rect.height; event.currentTarget.style.setProperty('--card-tilt-x', `${(x - .5) * 10}deg`); event.currentTarget.style.setProperty('--card-tilt-y', `${(.5 - y) * 8}deg`); event.currentTarget.style.setProperty('--spot-x', `${x * 100}%`); event.currentTarget.style.setProperty('--spot-y', `${y * 100}%`); }} onPointerLeave={event => { event.currentTarget.style.setProperty('--card-tilt-x', '0deg'); event.currentTarget.style.setProperty('--card-tilt-y', '0deg'); }}><Link className="project-link" href={`/${locale}/projects/${p.slug}`} aria-label={`${p.name} — ${t.detailsProject}`}><div className={`project-art ${p.art}`}><img className="project-thumb" src={p.image} alt="" loading="lazy"/><span className="project-open"><MoveUpRight size={17}/></span><span className={`project-live-badge ${p.liveUrl ? '' : 'source-only'}`}>{p.liveUrl ? (locale === 'ar' ? 'نسخة مباشرة' : 'Live demo') : (locale === 'ar' ? 'تفاصيل المشروع' : 'Case study')}</span></div><div className="project-info"><div className="project-meta"><span>{p.category} · {p.projectType}</span><span>{p.n}</span></div><h3>{p.name}</h3><p>{p.desc}</p><div className="tags">{p.tags.slice(0,3).map(tag => <span key={tag} className="tag">{tag}</span>)}</div><div className="project-card-link">{t.detailsProject} <ArrowUpRight size={14}/></div></div></Link>{p.liveUrl && <a className="project-live-link" href={p.liveUrl} target="_blank" rel="noreferrer" aria-label={`${p.name} — ${t.liveProject}`}><span>{t.liveProject}</span><ExternalLink size={14}/></a>}</article>)}</div><div style={{textAlign:'center',marginTop:28}}><a className="button" href="https://github.com/faresabrahyim" target="_blank" rel="noreferrer">{t.allProjects}<ExternalLink size={14}/></a></div></section>
      <section className="section" id="skills"><div className="skills-layout"><div className="skills-copy fade-up"><div className="section-kicker">{t.skillsKicker}</div><h2>{t.skillsTitle}</h2><p>{t.skillsDesc}</p><div className="skill-carousel"><div className="skill-list" aria-label={locale === 'ar' ? 'المهارات التقنية' : 'Technical skills'}>{stack.map((s,i)=><div className="skill-token-slot" key={s} style={{'--skill-angle': `${(i * 360) / stack.length}deg`} as CSSProperties}><span className="skill-pill"><b>{String(i+1).padStart(2,'0')}</b>{s}</span></div>)}</div></div></div><div className="orbit-stage fade-up" onPointerMove={event => { if (event.pointerType === 'touch') return; const rect = event.currentTarget.getBoundingClientRect(); const x = (event.clientX - rect.left) / rect.width; const y = (event.clientY - rect.top) / rect.height; event.currentTarget.style.setProperty('--orbit-tilt-x', `${(x - .5) * 18}deg`); event.currentTarget.style.setProperty('--orbit-tilt-y', `${(.5 - y) * 14}deg`); }} onPointerLeave={event => { event.currentTarget.style.setProperty('--orbit-tilt-x', '0deg'); event.currentTarget.style.setProperty('--orbit-tilt-y', '0deg'); }}><div className="orbit-3d-rig"><div className="skill-orbit orbit-3">{orbit3.map((x,i)=><span className="orbit-item" key={i}>{x}</span>)}</div><div className="skill-orbit orbit-2">{orbit2.map((x,i)=><span className="orbit-item" key={i}>{x}</span>)}</div><div className="skill-orbit orbit-1">{orbit1.map((x,i)=><span className="orbit-item" key={i}>{x}</span>)}</div><div className="orbit-center"><div><span><Code2 size={27}/></span><small>FRONTEND</small></div></div></div></div></div></section>
      <section className="section" id="background"><div className="section-head fade-up"><div><div className="section-kicker">{t.educationKicker}</div><h2>{t.educationTitle}</h2></div><p className="section-sub">{t.educationDesc}</p></div><div className="background-grid"><article className="background-card fade-up"><div className="service-icon"><Code2 size={19}/></div><div className="section-kicker">{t.education}</div><h3>{t.university}</h3></article><article className="background-card fade-up"><div className="service-icon"><Sparkles size={19}/></div><div className="section-kicker">{t.certificateTitle}</div><div className="certificate-list">{t.certificates.map((certificate,i)=><div className="certificate-item" key={certificate}><span>{String(i+1).padStart(2,'0')}</span><strong>{certificate}</strong></div>)}</div></article><article className="background-card fade-up"><div className="service-icon"><Mail size={19}/></div><div className="section-kicker">{t.languagesTitle}</div><div className="certificate-list">{t.languages.map((language,i)=><div className="certificate-item" key={language}><span>{String(i+1).padStart(2,'0')}</span><strong>{language}</strong></div>)}</div></article></div></section>
      <section className="section" id="services"><div className="section-head fade-up"><div><div className="section-kicker">{t.servicesKicker}</div><h2>{t.servicesTitle}</h2></div><p className="section-sub">{t.servicesDesc}</p></div><div className="services-grid">{t.services.map((s,i)=>{const Icon=[Layers3,PenTool,Smartphone][i];return <article className="service fade-up" key={s[0]}><div className="service-icon"><Icon size={19}/></div><h3>{s[0]}</h3><p>{s[1]}</p></article>})}</div></section>
      <section className="section" id="contact"><div className="contact-box fade-up"><div><div className="section-kicker" style={{color:'#31451e'}}>{t.contactKicker}</div><h2>{t.contactTitle}</h2><p>{t.contactDesc}</p></div><a className="button" href="mailto:faresabrahyim@gmail.com">{t.send}<ArrowUpRight size={16}/></a></div></section>
      <footer className="footer"><span>© 2026 Fares Abrahyim · {t.rights}</span><div className="socials"><a href="https://github.com/faresabrahyim" aria-label="GitHub"><Github size={16}/></a><a href="https://linkedin.com/in/fares-abrahyim-b63134395" aria-label="LinkedIn"><Linkedin size={16}/></a><a href="mailto:faresabrahyim@gmail.com" aria-label="Email"><Mail size={16}/></a><a href="tel:+201206132287" aria-label={locale === 'ar' ? 'اتصال هاتفي' : 'Phone'}><Phone size={16}/></a></div></footer>
    </div>
  </main></>;
}
