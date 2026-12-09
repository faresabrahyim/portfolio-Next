'use client';

import { useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { Code2, Cpu } from 'lucide-react';

export default function PortraitStage({ locale }: { locale: 'ar' | 'en' }) {
  const stageRef = useRef<HTMLDivElement>(null);

  const tiltWithPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    stageRef.current.style.setProperty('--tilt-x', `${(0.5 - y) * 10}deg`);
    stageRef.current.style.setProperty('--tilt-y', `${(x - 0.5) * 14}deg`);
    stageRef.current.style.setProperty('--spot-x', `${x * 100}%`);
    stageRef.current.style.setProperty('--spot-y', `${y * 100}%`);
  };

  const resetTilt = () => {
    if (!stageRef.current) return;
    stageRef.current.style.setProperty('--tilt-x', '0deg');
    stageRef.current.style.setProperty('--tilt-y', '0deg');
    stageRef.current.style.setProperty('--spot-x', '50%');
    stageRef.current.style.setProperty('--spot-y', '35%');
  };

  return <div ref={stageRef} className="visual portrait-visual" onPointerMove={tiltWithPointer} onPointerLeave={resetTilt}>
    <div className="portrait-frame">
      <img src="/fares-portrait.jpg" alt={locale === 'ar' ? 'صورة فارس إبراهيم، مهندس تكنولوجيا معلومات ومطور واجهات أمامية' : 'Fares Ibrahyim, IT Engineer and Frontend Developer'} fetchPriority="high"/>
      <div className="portrait-shine"/>
      <div className="portrait-caption"><span>FARES IBRAHYIM</span><strong>{locale === 'ar' ? 'مهندس تكنولوجيا معلومات' : 'IT ENGINEER'}</strong></div>
    </div>
    <div className="float-card card-a portrait-chip"><span><Cpu size={14}/> {locale === 'ar' ? 'مهندس IT' : 'IT Engineer'}</span><small>{locale === 'ar' ? 'جامعة برج العرب التكنولوجية' : 'Borg El Arab Technological University'}</small></div>
    <div className="float-card card-b portrait-chip"><span><Code2 size={14}/> React.js</span><small>Frontend · JavaScript · TypeScript</small></div>
    <div className="portrait-spark spark-one"/><div className="portrait-spark spark-two"/>
  </div>;
}
