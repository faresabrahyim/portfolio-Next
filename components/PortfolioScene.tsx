'use client';

import { Suspense, useEffect, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';

type Point = [number, number, number];

function Planet({ position, radius, color, glow, ring = false, speed = 0.2 }: {
  position: Point; radius: number; color: string; glow: string; ring?: boolean; speed?: number;
}) {
  return <Float speed={speed} rotationIntensity={0.08} floatIntensity={0.12}>
    <group position={position}>
      <mesh>
        <sphereGeometry args={[radius, 56, 56]}/>
        <meshStandardMaterial color={color} roughness={0.54} metalness={0.14}/>
      </mesh>
      <mesh scale={1.065}>
        <sphereGeometry args={[radius, 40, 40]}/>
        <meshBasicMaterial color={glow} transparent opacity={0.11} side={THREE.BackSide}/>
      </mesh>
      {ring && <mesh rotation={[1.18, 0.1, -0.12]}>
        <ringGeometry args={[radius * 1.35, radius * 2.05, 112]}/>
        <meshStandardMaterial color="#dfc69b" metalness={0.45} roughness={0.38} transparent opacity={0.7} side={THREE.DoubleSide}/>
      </mesh>}
      <mesh position={[radius * 1.55, -radius * 0.48, radius * 0.12]}>
        <sphereGeometry args={[radius * 0.13, 20, 20]}/>
        <meshStandardMaterial color="#d9e3ee" roughness={0.8}/>
      </mesh>
    </group>
  </Float>;
}

function SpaceJourney({ pointer }: { pointer: MutableRefObject<{ x: number; y: number }> }) {
  const journey = useRef<THREE.Group>(null);
  const starLayer = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const scroll = typeof window === 'undefined' ? 0 : window.scrollY / Math.max(1, window.innerHeight);
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (journey.current) {
      const targetY = scroll * 4.6;
      journey.current.position.y = reduced ? targetY : THREE.MathUtils.damp(journey.current.position.y, targetY, 2.15, delta);
      journey.current.rotation.y = reduced ? 0 : THREE.MathUtils.damp(journey.current.rotation.y, pointer.current.x * 0.035, 2, delta);
      journey.current.rotation.x = reduced ? 0 : THREE.MathUtils.damp(journey.current.rotation.x, -pointer.current.y * 0.018, 2, delta);
    }
    if (starLayer.current && !reduced) {
      starLayer.current.rotation.y = THREE.MathUtils.damp(starLayer.current.rotation.y, pointer.current.x * 0.014, 1.2, delta);
      starLayer.current.rotation.x = THREE.MathUtils.damp(starLayer.current.rotation.x, -pointer.current.y * 0.01, 1.2, delta);
    }
  });

  return <>
    <group ref={starLayer}>
      <Stars radius={100} depth={62} count={3400} factor={3.2} saturation={0.42} fade speed={0.28}/>
      <Sparkles count={170} scale={[24, 36, 18]} size={1.7} speed={0.14} opacity={0.42} color="#bfe8ff" position={[0, -10, -5]}/>
      <Sparkles count={34} scale={[18, 30, 12]} size={3} speed={0.08} opacity={0.18} color="#d8a8ff" position={[0, -12, -7]}/>
    </group>
    <group ref={journey}>
      {/* No planet is placed behind the portrait in the opening section. */}
      <group position={[0, -4.6, -5]}>
        <Planet position={[-8.2, 0.4, 0]} radius={1.13} color="#c9a56d" glow="#e7c995" ring/>
        <Planet position={[8.1, -0.8, -1.6]} radius={0.68} color="#538daf" glow="#83d5ff" speed={0.13}/>
      </group>
      <group position={[0, -9.2, -5]}>
        <Planet position={[8.1, 0.2, 0]} radius={1.48} color="#347baf" glow="#70d0ff" speed={0.16}/>
        <mesh position={[8.1, 0.2, 0]} scale={1.02}>
          <sphereGeometry args={[1.49, 32, 32]}/>
          <MeshDistortMaterial color="#62c7a4" transparent opacity={0.19} roughness={0.4} distort={0.07} speed={0.18}/>
        </mesh>
      </group>
      <group position={[0, -13.8, -5]}>
        <Planet position={[-8.2, 0.2, 0]} radius={1.05} color="#bd654c" glow="#ffad83" speed={0.12}/>
        <Planet position={[8.2, -0.8, -1]} radius={0.72} color="#b592d4" glow="#e3bdff" ring speed={0.18}/>
      </group>
      <group position={[0, -18.4, -5]}>
        <Planet position={[8.1, 0.1, 0]} radius={1.4} color="#a98563" glow="#ffc38c" ring speed={0.1}/>
        <mesh position={[8.1, 0.1, 0]} rotation={[0.35, 0.1, 0]}>
          <torusGeometry args={[1.83, 0.016, 8, 112]}/>
          <meshBasicMaterial color="#ffd9aa" transparent opacity={0.44}/>
        </mesh>
      </group>
      <group position={[0, -23, -5]}>
        <Planet position={[-8.2, 0.2, 0]} radius={1.28} color="#c77756" glow="#ffb47e" speed={0.14}/>
      </group>
    </group>
  </>;
}

export default function PortfolioScene() {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  return <div className="portfolio-scene" aria-hidden="true">
    <Canvas dpr={[1, 1.35]} camera={{ position: [0, 0, 17], fov: 43, near: 0.1, far: 120 }} gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}>
      <ambientLight intensity={0.56}/>
      <directionalLight position={[6, 8, 8]} intensity={1.45} color="#dff3ff"/>
      <pointLight position={[-8, 5, 3]} intensity={12} distance={28} color="#75cfff"/>
      <pointLight position={[8, -11, 4]} intensity={10} distance={26} color="#b18aff"/>
      <Suspense fallback={null}><SpaceJourney pointer={pointer}/></Suspense>
    </Canvas>
  </div>;
}
