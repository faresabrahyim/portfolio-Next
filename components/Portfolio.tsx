'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { ArrowDown, ArrowUpRight, Code2, Layers3, Moon, Sun, PenTool, Smartphone, Github, Linkedin, Mail, ExternalLink, Sparkles, Phone, Menu, X } from 'lucide-react';
import { projects } from '@/data/projects';
import PortraitStage from '@/components/PortraitStage';
import ProjectScroller from '@/components/ProjectScroller';

const PortfolioScene = dynamic(() => import('@/components/PortfolioScene'), { ssr: false, loading: () => null });
const SkillsOrbit3D = dynamic(() => import('@/components/SkillsOrbit3D'), { ssr: false, loading: () => <div className="skills-3d-loading" aria-hidden="true"/> });

const copy = {
  en: {
    nav: ['About', 'Projects', 'Skills', 'Education', 'Services', 'Contact'],
    eyebrow: 'IT Engineer · Front-End Developer',
    name: 'Fares Ibrahyim', titleA: 'Building the', titleB: 'web,', titleC: 'with care', titleD: 'and curiosity.',
    intro: 'I’m Fares Ibrahyim, an IT engineer and front-end developer focused on responsive React and Next.js interfaces, practical problem-solving, and reliable user experiences.',
    work: 'Explore my work', contact: 'Let’s talk', projectCount: 'Featured projects', certificatesCount: 'Certificates', stack: 'Core technology', downloadCv: 'Download my CV', liveProject: 'Open live project', detailsProject: 'Project details',
    projectKicker: 'Selected work', projectTitle: 'A few things I’ve built.', projectDesc: 'A mix of product thinking, clean interfaces, and details that make the experience feel right.', allProjects: 'View all projects',
    skillsKicker: 'Skills & technologies', skillsTitle: 'A toolkit across web, motion, and IT.', skillsDesc: 'A 3D orbit highlights my core tools. Explore the complete set below, from frontend and animation to testing, databases, Linux, and networking.',
    skillGroups: [['Programming Languages', ['JavaScript (ES6+)', 'TypeScript', 'Python', 'C', 'C++', 'SQL']], ['Frontend Fundamentals', ['HTML5', 'CSS3', 'Responsive Web Design', 'Semantic HTML', 'Accessibility (WCAG)', 'SEO Fundamentals', 'Cross-Browser Compatibility']], ['Frontend Development', ['React', 'React Hooks', 'Context API', 'React Router', 'Next.js', 'App Router', 'Server & Client Components', 'SSR', 'SSG', 'API Integration']], ['Styling & UI', ['Tailwind CSS', 'Sass/SCSS', 'CSS Modules', 'Bootstrap', 'shadcn/ui', 'Material UI']], ['State & Data Fetching', ['Redux Toolkit', 'Zustand', 'TanStack Query', 'Fetch API', 'Axios']], ['Forms & Validation', ['React Hook Form', 'Zod']], ['3D & Animation', ['Three.js', '@react-three/fiber', 'Framer Motion', 'GSAP']], ['Testing & Code Quality', ['Vitest', 'Jest', 'React Testing Library', 'Playwright', 'ESLint', 'Prettier']], ['Databases', ['SQL', 'PostgreSQL', 'Microsoft SQL Server']], ['IT, Linux & Networking', ['Linux', 'Bash', 'IT Troubleshooting', 'TCP/IP', 'DNS', 'HTTP/HTTPS']], ['Tools', ['Git', 'GitHub', 'npm', 'Vite', 'Visual Studio Code', 'Chrome DevTools', 'Postman']], ['Soft Skills', ['Problem-Solving', 'Teamwork', 'Communication', 'Self-Learning', 'Adaptability', 'Time Management', 'Critical Thinking', 'Attention to Detail']]],
    educationKicker: 'Experience, education & certificates', educationTitle: 'Learning through building.', educationDesc: 'Independent project experience alongside my Information Technology studies at Borg El Arab Technological University.', education: 'Information Technology', university: 'Borg El Arab Technological University', educationPeriod: 'College of Information Technology · 2023 – Expected 2027', experienceTitle: 'Independent Project Experience · 2026', experienceItems: ['Completed four independent frontend projects: three e-commerce apps and one job board.', 'Built FreshCart shopping flows for browsing, product details, cart, wishlist, and authentication.', 'Built Jobify authentication, protected routes, and an interactive dashboard.'], activityTitle: 'Technical Activities', activityItems: ['ICPC-related technical activities and collaborative learning at Borg El Arab Technological University.', 'Interested in software development, problem-solving, and cybersecurity.'], certificateTitle: 'Certifications', certificates: ['Front-End Development · Route (2025)', 'Artificial Intelligence with Python (2025)', 'Raspberry Pi · Borg El Arab Technological University (2025)'],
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
    name: 'فارس إبراهيم', titleA: 'أبني تجارب', titleB: 'ويب،', titleC: 'بشغف', titleD: 'واهتمام.',
    intro: 'أنا فارس إبراهيم، مهندس تكنولوجيا معلومات ومطور واجهات أمامية، أركز على بناء واجهات متجاوبة باستخدام React وNext.js وحل المشكلات بشكل عملي.',
    work: 'شاهد أعمالي', contact: 'لنتحدث', projectCount: 'مشاريع مختارة', certificatesCount: 'شهادات', stack: 'تقنيتي الأساسية', downloadCv: 'حمّل سيرتي الذاتية', liveProject: 'افتح المشروع مباشرًا', detailsProject: 'تفاصيل المشروع',
    projectKicker: 'أعمال مختارة', projectTitle: 'بعض الأشياء التي بنيتها.', projectDesc: 'مزيج من التفكير في المنتج والواجهات النظيفة والتفاصيل التي تجعل التجربة متكاملة.', allProjects: 'كل المشاريع',
    skillsKicker: 'المهارات والتقنيات', skillsTitle: 'عدة أدوات للويب والحركة وتقنية المعلومات.', skillsDesc: 'المدار ثلاثي الأبعاد يبرز أهم التقنيات، وتجد تحته القائمة الكاملة للواجهات والحركة والاختبار وقواعد البيانات وLinux والشبكات.',
    skillGroups: [['لغات البرمجة', ['JavaScript (ES6+)', 'TypeScript', 'Python', 'C', 'C++', 'SQL']], ['أساسيات الواجهات', ['HTML5', 'CSS3', 'تصميم متجاوب', 'HTML دلالي', 'إمكانية الوصول (WCAG)', 'أساسيات SEO', 'توافق المتصفحات']], ['تطوير الواجهات', ['React', 'React Hooks', 'Context API', 'React Router', 'Next.js', 'App Router', 'Server & Client Components', 'SSR', 'SSG', 'تكامل API']], ['التنسيق وواجهة المستخدم', ['Tailwind CSS', 'Sass/SCSS', 'CSS Modules', 'Bootstrap', 'shadcn/ui', 'Material UI']], ['إدارة الحالة وجلب البيانات', ['Redux Toolkit', 'Zustand', 'TanStack Query', 'Fetch API', 'Axios']], ['النماذج والتحقق', ['React Hook Form', 'Zod']], ['3D والحركة', ['Three.js', '@react-three/fiber', 'Framer Motion', 'GSAP']], ['الاختبار وجودة الكود', ['Vitest', 'Jest', 'React Testing Library', 'Playwright', 'ESLint', 'Prettier']], ['قواعد البيانات', ['SQL', 'PostgreSQL', 'Microsoft SQL Server']], ['تقنية المعلومات وLinux والشبكات', ['Linux', 'Bash', 'دعم واستكشاف أعطال IT', 'TCP/IP', 'DNS', 'HTTP/HTTPS']], ['الأدوات', ['Git', 'GitHub', 'npm', 'Vite', 'Visual Studio Code', 'Chrome DevTools', 'Postman']], ['المهارات الشخصية', ['حل المشكلات', 'العمل الجماعي', 'التواصل', 'التعلم الذاتي', 'المرونة', 'إدارة الوقت', 'التفكير النقدي', 'الاهتمام بالتفاصيل']]],
    educationKicker: 'الخبرة والتعليم والشهادات', educationTitle: 'أتعلم من خلال البناء.', educationDesc: 'خبرة عملية عبر المشاريع المستقلة بالتوازي مع دراسة تكنولوجيا المعلومات في جامعة برج العرب التكنولوجية.', education: 'تكنولوجيا المعلومات', university: 'جامعة برج العرب التكنولوجية', educationPeriod: 'كلية تكنولوجيا المعلومات · 2023 – متوقع 2027', experienceTitle: 'خبرة مشاريع مستقلة · 2026', experienceItems: ['إنجاز أربعة مشاريع مستقلة للواجهات: ثلاثة متاجر إلكترونية ومنصة وظائف.', 'بناء تدفقات FreshCart للتصفح وتفاصيل المنتج والسلة والمفضلة وتسجيل الدخول.', 'بناء تسجيل الدخول والمسارات المحمية ولوحة التحكم التفاعلية في Jobify.'], activityTitle: 'أنشطة تقنية', activityItems: ['المشاركة في أنشطة ICPC والتعلم التعاوني بجامعة برج العرب التكنولوجية.', 'اهتمامات في تطوير البرمجيات وحل المشكلات والأمن السيبراني.'], certificateTitle: 'الشهادات', certificates: ['تطوير الواجهات الأمامية · Route (2025)', 'الذكاء الاصطناعي باستخدام Python (2025)', 'Raspberry Pi · جامعة برج العرب التكنولوجية (2025)'],
    servicesKicker: 'ماذا أقدم', servicesTitle: 'من الفكرة إلى الواجهة.', servicesDesc: 'أبني تجارب واجهات أمامية متجاوبة وتفاعلات واضحة للمستخدم.',
    contactKicker: 'هل لديك فكرة؟', contactTitle: 'لنصنع شيئًا يستحق الاستخدام.', contactDesc: 'هل لديك مشروع أو ترغب في إلقاء التحية؟ بريدي مفتوح دائمًا.', send: 'ابدأ محادثة', rights: 'صُمم ونُفذ بكل عناية',
    services: [
      ['تطوير الواجهات', 'واجهات متجاوبة وسهلة الوصول مبنية بأحدث التقنيات واهتمام بكل تفصيلة.'],
      ['تصميم التجارب', 'أنظمة بصرية واضحة وتفاعلات عملية تجعل استخدام المنتج سهلًا وطبيعيًا.'],
      ['الحركة والتفاعل', 'حركات مدروسة تضيف وضوحًا وشخصية ولمسة من المتعة للتجارب اليومية.'],
    ],
  },
};

const stack = ['React', 'Next.js', 'TypeScript', 'JavaScript ES6+', 'Python', 'Tailwind CSS', 'Redux Toolkit', 'TanStack Query', 'Three.js', 'Framer Motion', 'Playwright', 'PostgreSQL', 'Linux', 'Git & GitHub'];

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
        <a className="brand" href={`/${locale}#about`}><span className="brand-mark">F.</span><span>Fares Ibrahyim</span></a>
        <nav className={`nav${mobileMenuOpen ? ' nav-open' : ''}`} id="main-navigation" aria-label={locale === 'ar' ? 'التنقل' : 'Main navigation'}>{t.nav.map((item, i) => <a key={item} href={`#${ids[i]}`} onClick={() => setMobileMenuOpen(false)}>{item}</a>)}</nav>
        <div className="actions"><button className="mobile-menu-button" onClick={() => setMobileMenuOpen(open => !open)} aria-expanded={mobileMenuOpen} aria-controls="main-navigation" aria-label={mobileMenuOpen ? (locale === 'ar' ? 'إغلاق القائمة' : 'Close navigation menu') : (locale === 'ar' ? 'فتح القائمة' : 'Open navigation menu')}>{mobileMenuOpen ? <X size={17}/> : <Menu size={17}/>}</button><button className="icon-button" onClick={toggleTheme} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>{dark ? <Sun size={16}/> : <Moon size={16}/>}</button><button className="lang-button" onClick={switchLocale} aria-label={locale === 'ar' ? 'Switch language to English' : 'تغيير اللغة إلى العربية'}>{locale === 'ar' ? 'EN' : 'عربي'}</button></div>
      </header>
      <section className="hero" id="about">
        <div className="hero-copy"><div className="eyebrow hero-3d-label"><span className="dot"/>{t.eyebrow}</div><div className="hero-name">{t.name}</div><h1><span className="hero-3d-word">{t.titleA}</span><br/><em className="hero-3d-word">{t.titleB}</em> <span className="hero-3d-word">{t.titleC}</span><br/><span className="hero-3d-word">{t.titleD}</span></h1><p className="intro hero-3d-copy">{t.intro}</p><div className="hero-buttons"><a className="button primary" href="#projects">{t.work}<ArrowDown size={15}/></a><a className="button" href="/Fares-Ibrahyim-CV.pdf" download>{t.downloadCv}<ExternalLink size={15}/></a></div><div className="metrics"><div className="metric"><strong>{String(projects[locale].length).padStart(2,'0').replace(/\d/g, digit => locale === 'ar' ? '٠١٢٣٤٥٦٧٨٩'[Number(digit)] : digit)}</strong><span>{t.projectCount}</span></div><div className="metric"><strong>03</strong><span>{t.certificatesCount}</span></div><div className="metric"><strong>Next.js</strong><span>{t.stack}</span></div></div></div>
        <PortraitStage locale={locale}/>
      </section>
      <section className="section project-section" id="projects"><div className="section-head fade-up"><div><div className="section-kicker">{t.projectKicker}</div><h2>{t.projectTitle}</h2></div><p className="section-sub">{t.projectDesc}</p></div><ProjectScroller locale={locale} labels={{details:t.detailsProject,live:t.liveProject,scroll:locale === 'ar' ? 'مرّر لاستكشاف المشروع التالي' : 'Scroll to discover the next project'}}/><div style={{textAlign:'center',marginTop:24}}><a className="button" href="https://github.com/faresabrahyim" target="_blank" rel="noreferrer">{t.allProjects}<ExternalLink size={14}/></a></div></section>
      <section className="section" id="skills"><div className="section-head fade-up"><div><div className="section-kicker">{t.skillsKicker}</div><h2>{t.skillsTitle}</h2></div><p className="section-sub">{t.skillsDesc}</p></div><div className="skills-orbit-wrap"><div className="skills-orbit-halo"/><SkillsOrbit3D skills={stack} locale={locale}/><div className="skills-orbit-caption"><span>{locale === 'ar' ? 'مدار الأدوات' : 'THE TOOL ORBIT'}</span><i/><span>{locale === 'ar' ? 'حرّك المؤشر لاستكشاف المهارات' : 'HOVER A SKILL TO EXPLORE'}</span></div></div><ul className="skills-accessible-list" aria-label={locale === 'ar' ? 'المهارات التقنية' : 'Technical skills'}>{stack.map((skill,i)=><li key={skill}>{String(i+1).padStart(2,'0')} {skill}</li>)}</ul><div className="cv-skill-groups">{(t.skillGroups as [string,string[]][]).map(([group,items])=><article className="cv-skill-group fade-up" key={group}><h3>{group}</h3><div>{items.map(skill=><span className="cv-skill-chip" key={skill}>{skill}</span>)}</div></article>)}</div></section>
      <section className="section" id="background"><div className="section-head fade-up"><div><div className="section-kicker">{t.educationKicker}</div><h2>{t.educationTitle}</h2></div><p className="section-sub">{t.educationDesc}</p></div><div className="background-grid"><article className="background-card fade-up"><div className="service-icon"><Code2 size={19}/></div><div className="section-kicker">{t.education}</div><h3>{t.university}</h3><p>{t.educationPeriod}</p></article><article className="background-card fade-up"><div className="service-icon"><Layers3 size={19}/></div><div className="section-kicker">{t.experienceTitle}</div><div className="certificate-list">{t.experienceItems.map((item,i)=><div className="certificate-item" key={item}><span>{String(i+1).padStart(2,'0')}</span><strong>{item}</strong></div>)}</div></article><article className="background-card fade-up"><div className="service-icon"><Sparkles size={19}/></div><div className="section-kicker">{t.certificateTitle}</div><div className="certificate-list">{t.certificates.map((certificate,i)=><div className="certificate-item" key={certificate}><span>{String(i+1).padStart(2,'0')}</span><strong>{certificate}</strong></div>)}</div></article><article className="background-card fade-up"><div className="service-icon"><Code2 size={19}/></div><div className="section-kicker">{t.activityTitle}</div><div className="certificate-list">{t.activityItems.map((activity,i)=><div className="certificate-item" key={activity}><span>{String(i+1).padStart(2,'0')}</span><strong>{activity}</strong></div>)}</div></article></div></section>
      <section className="section" id="services"><div className="section-head fade-up"><div><div className="section-kicker">{t.servicesKicker}</div><h2>{t.servicesTitle}</h2></div><p className="section-sub">{t.servicesDesc}</p></div><div className="services-grid">{t.services.map((s,i)=>{const Icon=[Layers3,PenTool,Smartphone][i];return <article className="service fade-up" key={s[0]}><div className="service-icon"><Icon size={19}/></div><h3>{s[0]}</h3><p>{s[1]}</p></article>})}</div></section>
      <section className="section" id="contact"><div className="contact-box fade-up"><div><div className="section-kicker" style={{color:'#31451e'}}>{t.contactKicker}</div><h2>{t.contactTitle}</h2><p>{t.contactDesc}</p></div><a className="button" href="mailto:faresabrahyim@gmail.com">{t.send}<ArrowUpRight size={16}/></a></div></section>
      <footer className="footer"><span>© 2026 Fares Ibrahyim · {t.rights}</span><div className="socials"><a href="https://github.com/faresabrahyim" aria-label="GitHub"><Github size={16}/></a><a href="https://linkedin.com/in/fares-abrahyim-b63134395" aria-label="LinkedIn"><Linkedin size={16}/></a><a href="mailto:faresabrahyim@gmail.com" aria-label="Email"><Mail size={16}/></a><a href="tel:+201206132287" aria-label={locale === 'ar' ? 'اتصال هاتفي' : 'Phone'}><Phone size={16}/></a></div></footer>
    </div>
  </main></>;
}

