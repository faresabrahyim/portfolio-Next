'use client';

import { useEffect, useState } from 'react';

export default function TvIntro() {
  const [show, setShow] = useState(true);
  const [locale, setLocale] = useState<'ar' | 'en'>('en');

  useEffect(() => {
    setLocale(document.documentElement.lang === 'ar' ? 'ar' : 'en');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShow(false);
      return;
    }
    const timer = window.setTimeout(() => setShow(false), 3600);
    return () => window.clearTimeout(timer);
  }, []);

  if (!show) return null;
  return <div className="tv-intro" aria-hidden="true">
    <div className="tv-intro-noise"/>
    <div className="tv-intro-set">
      <div className="tv-intro-shadow"/>
      <div className="tv-intro-console">
        <div className="tv-intro-speaker"/>
        <div className="tv-intro-screen-shell">
          <div className="tv-intro-screen">
            <div className="tv-intro-screen-copy">
              <span className="tv-intro-mark">F<span>.</span></span>
              <span className="tv-intro-overline">PORTFOLIO · 2026</span>
              <strong>Fares<br/>Ibrahyim</strong>
              <span>{locale === 'ar' ? 'مهندس IT · مطور واجهات أمامية' : 'IT Engineer · Front-End Developer'}</span>
              <i/>
            </div>
            <img src="/fares-portrait.jpg" alt=""/>
            <span className="tv-intro-scanlines"/>
            <span className="tv-intro-glass"/>
          </div>
        </div>
        <div className="tv-intro-controls"><i/><i/><i/><span>ON AIR</span></div>
        <div className="tv-intro-leg tv-intro-leg-left"/><div className="tv-intro-leg tv-intro-leg-right"/>
      </div>
      <div className="tv-intro-caption">INITIALIZING EXPERIENCE <span>•</span> PLEASE STAND BY</div>
    </div>
  </div>;
}
