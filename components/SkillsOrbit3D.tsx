'use client';

import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function SkillToken({ label, index, total, radius, active, onActiveChange }: {
  label: string; index: number; total: number; radius: number; active: boolean;
  onActiveChange: (index: number) => void;
}) {
  const token = useRef<THREE.Group>(null);
  const labelElement = useRef<HTMLButtonElement>(null);
  const tokenMaterial = useRef<THREE.MeshPhysicalMaterial>(null);
  const worldPosition = useRef(new THREE.Vector3());
  const angle = (index / total) * Math.PI * 2;
  const width = Math.max(1.34, Math.min(1.92, 0.58 + label.length * 0.045));

  useFrame(() => {
    if (!token.current || !labelElement.current) return;
    token.current.getWorldPosition(worldPosition.current);
    const front = THREE.MathUtils.smoothstep(worldPosition.current.z, -3.8, 2.4);
    const focus = Math.max(front, active ? 1 : 0);
    if (tokenMaterial.current) {
      tokenMaterial.current.opacity = 0.025 + focus * 0.2;
      tokenMaterial.current.emissiveIntensity = active ? 0.55 : 0.025 + front * 0.08;
    }
    labelElement.current.style.opacity = String(0.14 + focus * 0.86);
    labelElement.current.style.filter = `blur(${(1 - focus) * 1.1}px)`;
    labelElement.current.style.transform = `scale(${0.9 + focus * 0.12})`;
    labelElement.current.style.borderColor = active || front > 0.76 ? '#d8ff92' : '#b4e96370';
    labelElement.current.style.boxShadow = active || front > 0.76
      ? '0 0 34px #b4e96370, 0 16px 34px #0008, inset 0 1px #fff6'
      : '0 10px 28px #0007, inset 0 1px #ffffff2b';
  });

  return <group ref={token} position={[Math.sin(angle) * radius, Math.cos(angle) * radius, 0]}>
    <mesh>
      <boxGeometry args={[width, 0.48, 0.15]}/>
      <meshPhysicalMaterial ref={tokenMaterial} color="#0f1619" emissive="#a8de4d" emissiveIntensity={0.03} metalness={0.5} roughness={0.24} clearcoat={1} transparent opacity={0.04}/>
    </mesh>
    <Html center position={[0, 0, 0.12]} distanceFactor={9} zIndexRange={[12, 0]}>
      <button
        ref={labelElement}
        type="button"
        className="skill-3d-label"
        aria-pressed={active}
        aria-label={`${label} skill`}
        onPointerEnter={() => onActiveChange(index)}
        onPointerLeave={() => onActiveChange(-1)}
        onFocus={() => onActiveChange(index)}
        onBlur={() => onActiveChange(-1)}
      ><b>{String(index + 1).padStart(2, '0')}</b>{label}</button>
    </Html>
  </group>;
}

function SkillScene({ skills, active, onActiveChange, reducedMotion }: {
  skills: string[]; active: number; onActiveChange: (index: number) => void; reducedMotion: boolean;
}) {
  const wheel = useRef<THREE.Group>(null);
  const angle = useRef(-0.2);
  const radius = 3.85;

  useFrame((_, delta) => {
    if (!wheel.current || reducedMotion) return;
    const speed = active >= 0 ? 0.035 : 0.085;
    angle.current += delta * speed;
    wheel.current.rotation.y = 0.1;
    wheel.current.rotation.x = 0.08;
    wheel.current.rotation.z = angle.current;
  });

  return <>
    <ambientLight intensity={1.1}/>
    <pointLight position={[-5, 4, 7]} intensity={42} color="#ddff9e"/>
    <pointLight position={[5, -3, 3]} intensity={24} color="#80cfff"/>
    <Sparkles count={64} scale={[11, 10, 7]} size={1.5} speed={reducedMotion ? 0 : 0.2} color="#d7ffa0"/>
    <group ref={wheel}>
      <mesh>
        <torusGeometry args={[radius, 0.014, 10, 180]}/>
        <meshStandardMaterial color="#b7eb63" emissive="#8bb647" emissiveIntensity={0.32} metalness={0.55} roughness={0.28}/>
      </mesh>
      <mesh scale={1.035}>
        <torusGeometry args={[radius, 0.006, 8, 180]}/>
        <meshBasicMaterial color="#c1f36b" transparent opacity={0.24}/>
      </mesh>
      {skills.map((skill, index) => <SkillToken key={skill} label={skill} index={index} total={skills.length} radius={radius} active={active === index} onActiveChange={onActiveChange}/>) }
      <group position={[0, 0, 0.06]}>
        <mesh>
          <icosahedronGeometry args={[0.72, 2]}/>
          <meshPhysicalMaterial color="#c1f36b" emissive="#7cae39" emissiveIntensity={0.52} metalness={0.55} roughness={0.2} clearcoat={1}/>
        </mesh>
        <mesh scale={1.35}>
          <icosahedronGeometry args={[0.72, 1]}/>
          <meshBasicMaterial color="#c1f36b" wireframe transparent opacity={0.22}/>
        </mesh>
        <Html center position={[0, 0, 0.88]} distanceFactor={8}>
          <span className="skill-3d-core-label">FRONTEND<br/><b>IT · REACT</b></span>
        </Html>
      </group>
    </group>
  </>;
}

export default function SkillsOrbit3D({ skills, locale = 'en' }: { skills: readonly string[]; locale?: 'ar' | 'en' }) {
  const [active, setActive] = useState(-1);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return <Canvas
    className="skills-3d-canvas"
    dpr={[1, 1.25]}
    camera={{ position: [0, 0, 14], fov: 36, near: 0.1, far: 50 }}
    gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
    aria-label={locale === 'ar' ? 'مدار ثلاثي الأبعاد للمهارات التقنية' : 'Three dimensional orbit of technical skills'}
    onCreated={({ camera, size }) => {
      if (!(camera instanceof THREE.PerspectiveCamera)) return;
      camera.position.z = size.width < 520 ? 18 : 14;
      camera.fov = size.width < 520 ? 38 : 36;
      camera.updateProjectionMatrix();
    }}
  ><SkillScene skills={[...skills]} active={active} onActiveChange={setActive} reducedMotion={reducedMotion}/></Canvas>;
}
