/* eslint-disable react/no-unknown-property */
import React, { Suspense } from 'react';
import { OrbitControls, Stars, Environment, ContactShadows, Sparkles, Float } from '@react-three/drei';
import SceneCanvas from './three/SceneCanvas';
import WebGLGate from './three/WebGLGate';
import useUIStore from '../stores/uiStore';

const Icosa = () => (
  <Float speed={1} rotationIntensity={0.6} floatIntensity={0.8}>
    <group>
      <mesh castShadow receiveShadow>
        <icosahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial color="#6EE7B7" metalness={0.4} roughness={0.15} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.6, 32, 32]} />
        <meshBasicMaterial color="#10B981" transparent opacity={0.12} />
      </mesh>
    </group>
  </Float>
);

const Hero3D: React.FC = () => {
  const enable3D = useUIStore((s) => s.enable3D);
  if (!enable3D) return null;
  return (
    <div className="relative h-64 w-full rounded-xl overflow-hidden border border-gray-800 bg-gradient-to-b from-gray-900 to-black">
      <WebGLGate>
        <SceneCanvas camera={{ position: [0, 0, 3.5], fov: 50 }}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[2, 2, 2]} intensity={0.9} castShadow />
          <Environment preset="city" />
          <Suspense fallback={null}>
            <Icosa />
            <Sparkles count={80} scale={[3.5, 2, 1]} size={2} speed={0.3} />
            <Stars radius={50} depth={20} count={1500} factor={2} saturation={0} fade speed={1} />
          </Suspense>
          <ContactShadows position={[0, -1.2, 0]} opacity={0.4} scale={8} blur={2.5} far={2.8} />
          <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.7} />
        </SceneCanvas>
      </WebGLGate>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      <div className="pointer-events-none absolute -inset-6 rounded-[2rem] opacity-20 blur-2xl bg-[radial-gradient(circle_at_30%_20%,#34D399,transparent_40%),radial-gradient(circle_at_70%_80%,#60A5FA,transparent_40%)]" />
    </div>
  );
};

export default Hero3D;
