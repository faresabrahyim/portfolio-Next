'use client';

import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

type SkillTokenProps = {
  label: string;
  index: number;
  total: number;
  radiusX: number;
  radiusZ: number;
};

function SkillToken({ label, index, total, radiusX, radiusZ }: SkillTokenProps) {
  const token = useRef<THREE.Group>(null);
  const labelElement = useRef<HTMLSpanElement>(null);
  const worldPosition = useRef(new THREE.Vector3());
  const angle = (index / total) * Math.PI * 2;
  const width = Math.max(1.42, Math.min(2.05, 0.72 + label.length * 0.055));

  useFrame(({ clock }) => {
    if (!token.current) return;
    token.current.position.y = Math.sin(clock.elapsedTime * 1.15 + index * 0.8) * 0.11;
    if (!labelElement.current) return;
    token.current.getWorldPosition(worldPosition.current);
    const front = THREE.MathUtils.smoothstep(worldPosition.current.z, -2.8, 2.2);
    labelElement.current.style.opacity = String(0.14 + front * 0.86);
    labelElement.current.style.filter = `blur(${(1 - front) * 1.3}px)`;
  });

  return (
    <group
      ref={token}
      position={[Math.sin(angle) * radiusX, 0, Math.cos(angle) * radiusZ]}
      rotation={[0, angle, 0]}
    >
      <RoundedBox args={[width, 0.52, 0.14]} radius={0.13} smoothness={5} castShadow receiveShadow>
        <meshStandardMaterial
          color="#111a24"
          metalness={0.72}
          roughness={0.27}
          emissive="#9acb46"
          emissiveIntensity={0.13}
        />
      </RoundedBox>
      <mesh position={[0, 0, 0.076]}>
        <planeGeometry args={[width - 0.08, 0.44]} />
        <meshBasicMaterial color="#16231c" transparent opacity={0.9} />
      </mesh>
      <Html center position={[0, 0, 0.105]} distanceFactor={8}>
        <span ref={labelElement} className="skill-3d-label">
          <b>{String(index + 1).padStart(2, '0')}</b>{label}
        </span>
      </Html>
    </group>
  );
}

function SkillScene({ skills }: { skills: string[] }) {
  const carousel = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const compact = viewport.width < 12;
  const radiusZ = compact ? Math.min(1.65, viewport.width * 0.18) : 2.7;
  const radiusX = compact ? viewport.width * 0.34 : Math.min(9.8, viewport.width * 0.43);

  useFrame(({ clock }, delta) => {
    if (!carousel.current) return;
    carousel.current.rotation.y -= delta * 0.26;
    carousel.current.rotation.x = Math.sin(clock.elapsedTime * 0.28) * 0.075;
    carousel.current.rotation.z = Math.sin(clock.elapsedTime * 0.19) * 0.025;
  });

  return (
    <>
      <ambientLight intensity={1.05} />
      <pointLight position={[-4, 5, 8]} intensity={45} color="#dcff9e" />
      <pointLight position={[7, -2, 2]} intensity={30} color="#85dfff" />
      <Sparkles count={90} scale={[22, 7, 12]} size={1.5} speed={0.28} color="#d7ffa0" />
      <group ref={carousel}>
        <group rotation={[Math.PI / 2, 0, 0]} scale={[radiusX, radiusZ, 1]}>
          <mesh>
            <torusGeometry args={[1, 0.006, 10, 200]} />
            <meshBasicMaterial color="#c1f36b" transparent opacity={0.55} />
          </mesh>
        </group>
        {skills.map((skill, index) => (
          <SkillToken key={skill} label={skill} index={index} total={skills.length} radiusX={radiusX} radiusZ={radiusZ} />
        ))}
        <group position={[0, 0, 0.1]}>
          <mesh>
            <icosahedronGeometry args={[0.73, 2]} />
            <meshPhysicalMaterial color="#c1f36b" emissive="#7cae39" emissiveIntensity={0.52} metalness={0.55} roughness={0.2} clearcoat={1} />
          </mesh>
          <mesh scale={1.35}>
            <icosahedronGeometry args={[0.73, 1]} />
            <meshBasicMaterial color="#c1f36b" wireframe transparent opacity={0.22} />
          </mesh>
          <Html center position={[0, 0, 0.88]} distanceFactor={8}>
            <span className="skill-3d-core-label">FRONTEND<br/><b>IT · REACT</b></span>
          </Html>
        </group>
      </group>
    </>
  );
}

export default function SkillsOrbit3D({ skills }: { skills: readonly string[] }) {
  return (
    <Canvas
      className="skills-3d-canvas"
      dpr={[1, 1.5]}
      camera={{ position: [0, 4.25, 15], fov: 36, near: 0.1, far: 80 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      aria-label="Three dimensional rotating frontend skills"
      onCreated={({ camera, size }) => {
        camera.position.set(0, size.width < 520 ? 1.15 : 2.2, size.width < 520 ? 10 : 15);
        if (camera instanceof THREE.PerspectiveCamera) camera.fov = size.width < 520 ? 43 : 36;
        camera.lookAt(0, 0, 0);
        if (camera instanceof THREE.PerspectiveCamera) camera.updateProjectionMatrix();
      }}
    >
      <SkillScene skills={[...skills]} />
    </Canvas>
  );
}
