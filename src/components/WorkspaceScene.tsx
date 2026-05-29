import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, OrbitControls, Sparkles, Stars } from '@react-three/drei';
import { LinearToneMapping, MathUtils } from 'three';
import { useMemo, useRef, useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';

const featureItems = [
  'Floating cyber monitors with live neon glow',
  'Immersive terminal and GitHub activity panels',
  'Responsive layout refined for thoughtful storytelling',
];

const activityCards = [
  { label: 'GitHub pulse', value: '35 commits', detail: 'Recent code updates and progress' },
  { label: 'Live demos', value: '3 apps', detail: 'Small project launches with useful features' },
  { label: 'Dev velocity', value: 'Weekly updates', detail: 'Regular improvements and bug fixes' },
];

const MonitorScreen = ({ color = '#08101b' }: { color?: string }) => (
  <group>
    <mesh position={[0, 0, 0.03]}>
      <planeGeometry args={[2.2, 1.35]} />
      <meshStandardMaterial color={color} emissive="#38bdf8" emissiveIntensity={0.9} roughness={0.1} metalness={0.2} transparent opacity={0.95} />
    </mesh>
    <mesh position={[-0.82, 0.44, 0.04]}>
      <boxGeometry args={[0.36, 0.08, 0.02]} />
      <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={0.75} />
    </mesh>
    <mesh position={[-0.08, 0.32, 0.04]}> 
      <boxGeometry args={[1.2, 0.12, 0.02]} />
      <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.5} transparent opacity={0.7} />
    </mesh>
    <group position={[-0.98, -0.3, 0.04]}> 
      {Array.from({ length: 5 }, (_, index) => (
        <mesh key={index} position={[index * 0.36, 0, 0]}>
          <boxGeometry args={[0.3, 0.06, 0.02]} />
          <meshStandardMaterial color={index % 2 === 0 ? '#22d3ee' : '#a855f7'} emissive={index % 2 === 0 ? '#22d3ee' : '#a855f7'} emissiveIntensity={0.45} transparent opacity={0.45} />
        </mesh>
      ))}
    </group>
  </group>
);

const Monitor = ({ position, rotation, pointer }: { position: [number, number, number]; rotation: [number, number, number]; pointer: [number, number] }) => {
  const ref = useRef<any>(null);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.x = MathUtils.lerp(ref.current.rotation.x, rotation[0] + pointer[1] * 0.04, 0.08);
      ref.current.rotation.y = MathUtils.lerp(ref.current.rotation.y, rotation[1] + pointer[0] * 0.06, 0.08);
      ref.current.rotation.z = MathUtils.lerp(ref.current.rotation.z, rotation[2], 0.08);
    }
  });

  return (
    <Float floatIntensity={0.45} rotationIntensity={0.5} speed={1.5}>
      <group ref={ref} position={position} rotation={rotation}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.6, 1.76, 0.18]} />
          <meshStandardMaterial color="#111827" roughness={0.18} metalness={0.86} />
        </mesh>
        <mesh position={[0, 0, 0.09]}>
          <boxGeometry args={[2.44, 1.58, 0.03]} />
          <meshStandardMaterial color="#020617" emissive="#0f172a" emissiveIntensity={0.4} roughness={0.15} metalness={0.32} />
        </mesh>
        <MonitorScreen />
        <mesh position={[0, -0.97, -0.09]} rotation={[-Math.PI / 2, 0, 0]}> 
          <boxGeometry args={[0.2, 0.05, 0.55]} />
          <meshStandardMaterial color="#0f172a" emissive="#38bdf8" emissiveIntensity={0.24} roughness={0.2} metalness={0.82} />
        </mesh>
        <mesh position={[-0.88, -0.85, 0.05]}> 
          <boxGeometry args={[0.34, 0.08, 0.1]} />
          <meshStandardMaterial color="#0f172a" emissive="#7c3aed" emissiveIntensity={0.15} roughness={0.25} />
        </mesh>
      </group>
    </Float>
  );
};

const Keyboard = ({ pointer }: { pointer: [number, number] }) => {
  const ref = useRef<any>(null);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y = MathUtils.lerp(ref.current.rotation.y, pointer[0] * 0.05, 0.08);
      ref.current.rotation.x = MathUtils.lerp(ref.current.rotation.x, -0.14 + pointer[1] * 0.03, 0.08);
    }
  });

  return (
    <group ref={ref} position={[0, -1.44, 0.55]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.18, 1.7]} />
        <meshStandardMaterial color="#111827" roughness={0.28} metalness={0.82} />
      </mesh>
      {Array.from({ length: 24 }, (_, index) => {
        const row = Math.floor(index / 12);
        const col = index % 12;
        return (
          <mesh key={index} position={[-1.44 + col * 0.24, 0.115 - row * 0.16, 0.5]}>
            <boxGeometry args={[0.22, 0.06, 0.12]} />
            <meshStandardMaterial color="#0b1323" emissive="#22d3ee" emissiveIntensity={0.14} roughness={0.32} metalness={0.46} />
          </mesh>
        );
      })}
    </group>
  );
};

const HoloPanel = ({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) => (
  <group position={position} rotation={rotation}>
    <mesh>
      <planeGeometry args={[1.3, 0.8]} />
      <meshStandardMaterial color="#0b1224" emissive="#8b5cf6" emissiveIntensity={1} transparent opacity={0.24} roughness={0.08} metalness={0.18} side={2} />
    </mesh>
    <mesh position={[0, 0.18, 0.01]}>
      <planeGeometry args={[1.1, 0.2]} />
      <meshStandardMaterial color="#56d9f0" emissive="#56d9f0" emissiveIntensity={0.8} transparent opacity={0.38} roughness={0.1} side={2} />
    </mesh>
    <mesh position={[-0.5, -0.05, 0.01]}> 
      <boxGeometry args={[0.42, 0.1, 0.02]} />
      <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.6} transparent opacity={0.55} roughness={0.1} />
    </mesh>
    <mesh position={[0.5, -0.12, 0.01]}> 
      <boxGeometry args={[0.7, 0.08, 0.02]} />
      <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.46} transparent opacity={0.35} roughness={0.14} />
    </mesh>
  </group>
);

const ContributionBar = ({ x, height }: { x: number; height: number }) => (
  <mesh position={[x, -0.45 + height / 8, 0.05]}> 
    <boxGeometry args={[0.18, height / 4, 0.08]} />
    <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.62} roughness={0.2} metalness={0.32} />
  </mesh>
);

const GitHubActivity = ({ pointer }: { pointer: [number, number] }) => {
  const ref = useRef<any>(null);
  const barHeights = useMemo(() => [0.55, 0.35, 0.6, 0.5, 0.4], []);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y = MathUtils.lerp(ref.current.rotation.y, -0.55 + pointer[0] * 0.03, 0.06);
      ref.current.rotation.x = MathUtils.lerp(ref.current.rotation.x, pointer[1] * 0.02, 0.06);
    }
  });

  return (
    <group ref={ref} position={[1.75, 0.45, -0.6]} rotation={[0, -0.55, 0]}> 
      <mesh>
        <boxGeometry args={[1.2, 1.15, 0.12]} />
        <meshStandardMaterial color="#0b1224" emissive="#0b1224" emissiveIntensity={0.24} roughness={0.26} />
      </mesh>
      <mesh position={[0, 0.42, 0.08]}> 
        <boxGeometry args={[0.9, 0.12, 0.04]} />
        <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={0.72} transparent opacity={0.55} />
      </mesh>
      {barHeights.map((height, index) => (
        <ContributionBar key={index} x={-0.48 + index * 0.23} height={height} />
      ))}
      <mesh position={[0, -0.4, 0.08]}> 
        <boxGeometry args={[0.58, 0.18, 0.04]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.6} transparent opacity={0.44} />
      </mesh>
    </group>
  );
};

const WorkspaceRig = ({ pointer }: { pointer: [number, number] }) => {
  const rig = useRef<any>(null);

  useFrame(() => {
    if (rig.current) {
      rig.current.rotation.y = MathUtils.lerp(rig.current.rotation.y, pointer[0] * 0.08, 0.05);
      rig.current.rotation.x = MathUtils.lerp(rig.current.rotation.x, pointer[1] * 0.05 - 0.08, 0.05);
    }
  });

  return (
    <group ref={rig} position={[0, -0.2, 0]}>
      <Monitor position={[0, 0.85, 0]} rotation={[0, 0, 0]} pointer={pointer} />
      <Monitor position={[-2.25, 0.5, -0.8]} rotation={[0, 0.45, -0.14]} pointer={pointer} />
      <Monitor position={[2.25, 0.35, -0.95]} rotation={[0, -0.45, 0.14]} pointer={pointer} />
      <Keyboard pointer={pointer} />
      <HoloPanel position={[-1.15, 1.08, -1.45]} rotation={[0.03, 0.48, 0]} />
      <HoloPanel position={[1.3, 0.88, -1.5]} rotation={[0.02, -0.5, 0]} />
      <GitHubActivity pointer={pointer} />
    </group>
  );
};

export const WorkspaceScene = () => {
  const [pointer, setPointer] = useState<[number, number]>([0, 0]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setPointer([((event.clientX - bounds.left) / bounds.width - 0.5) * 2, -((event.clientY - bounds.top) / bounds.height - 0.5) * 2]);
  };

  return (
    <section id="workspace" className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="mx-auto max-w-7xl space-y-10 rounded-[40px] border border-white/10 bg-slate-950/85 p-6 shadow-glass backdrop-blur-2xl">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-sky-500/10 bg-sky-400/10 px-4 py-2 text-sm uppercase tracking-[0.3em] text-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.1)]">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_18px_rgba(56,189,248,0.45)]" />
              workspace hero
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Award-winning developer portfolio centerpiece.</h2>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                A high-end developer hero experience built with floating UI, neon depth lighting, code animation cues, and rich product-focused storytelling.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <a href="#projects" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-400 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-glow transition duration-300 hover:scale-[1.02]">Explore case studies</a>
              <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-[color:var(--surface-strong)]/90 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:border-sky-300">Book a call</a>
            </div>
            <ul className="grid gap-3 pl-4 text-slate-300 before:content-[''] before:absolute before:left-0 before:top-0 before:h-full before:w-px before:bg-gradient-to-b from-sky-400 to-violet-500 relative">
              {featureItems.map((item) => (
                <li key={item} className="text-sm leading-6">{item}</li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          >
            <div
              className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#020617]/75 shadow-glass"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setPointer([0, 0])}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.18),_transparent_30%)]" />
              <Canvas
                dpr={[1, 1.4]}
                shadows
                camera={{ position: [0, 0.78, 7], fov: 36 }}
                gl={{ antialias: true, toneMapping: LinearToneMapping }}
                className="h-[580px] rounded-[32px]"
              >
                <fog attach="fog" args={['#020617', 6, 15]} />
                <ambientLight intensity={0.28} />
                <directionalLight position={[5, 6, 6]} intensity={1.1} color="#8b5cf6" />
                <pointLight position={[-4, 2.5, 4]} intensity={1.4} color="#22d3ee" />
                <pointLight position={[4.2, 1.2, 3.2]} intensity={1.2} color="#fb7185" />
                <spotLight position={[0, 5.8, 1.8]} angle={0.26} intensity={2.2} penumbra={0.45} color="#38bdf8" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
                <Environment preset="city" />
                <WorkspaceRig pointer={pointer} />
                <ContactShadows position={[0, -1.8, 0]} opacity={0.7} scale={12} blur={1.3} far={2.4} />
                <Sparkles count={70} scale={[10, 3, 10]} size={1.8} speed={0.35} color="#7c3aed" />
                <Stars radius={35} depth={20} count={860} factor={3} saturation={0.05} fade speed={0.6} />
                <OrbitControls enableZoom enablePan={false} enableDamping dampingFactor={0.09} autoRotate autoRotateSpeed={0.28} maxPolarAngle={1.45} minPolarAngle={0.62} />
              </Canvas>
              <div className="pointer-events-none absolute left-6 top-6 rounded-3xl border border-slate-700/50 bg-slate-950/80 px-4 py-3 text-sm text-slate-200 shadow-xl backdrop-blur-xl">
                <p className="font-medium text-slate-100">Live developer system</p>
                <p className="mt-2 text-xs text-slate-400">Realtime workspace visualization with active repo, terminal, and neon feedback.</p>
              </div>
            </div>
          </motion.div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {activityCards.map((card) => (
            <div key={card.label} className="rounded-[28px] border border-white/10 bg-slate-950/85 p-6 shadow-glass backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">{card.label}</p>
              <p className="mt-4 text-3xl font-semibold text-white">{card.value}</p>
              <p className="mt-2 text-sm text-slate-300">{card.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
