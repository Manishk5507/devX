/* eslint-disable react/no-unknown-property */
import React, { Suspense } from 'react';
import { Float, OrbitControls, Line, Html, Sparkles } from '@react-three/drei';
import SceneCanvas from './three/SceneCanvas';
import WebGLGate from './three/WebGLGate';
import useUIStore from '../stores/uiStore';

const Node: React.FC<{ position: [number, number, number]; color: string; label?: string }> = ({ position, color, label }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh position={position} castShadow onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
        <icosahedronGeometry args={[0.25, 0]} />
        <meshStandardMaterial color={hover ? 'white' : color} metalness={0.3} roughness={0.3} />
        {label && (
          <Html center distanceFactor={6} style={{ pointerEvents: 'none' }}>
            <span className="text-xs bg-black/60 border border-gray-800 rounded px-2 py-0.5">{label}</span>
          </Html>
        )}
      </mesh>
    </Float>
  );
};

const Links: React.FC<{ points: [number, number, number][][]; color?: string }> = ({ points, color = '#334155' }) => (
  <group>
    {points.map((seg, idx) => (
      <Line key={idx} points={seg} color={color} lineWidth={1} dashed={false} />
    ))}
  </group>
);

export const ThreeRoadmapPreview: React.FC = () => {
  const enable3D = useUIStore((s) => s.enable3D);
  if (!enable3D) return null;
  const nodes: [number, number, number][] = [
    [-1.8, 0.6, 0],
    [-0.6, -0.2, 0],
    [0.8, 0.4, 0],
    [1.8, -0.5, 0]
  ];
  const links: [number, number, number][][] = nodes.slice(0, -1).map((n, i) => [n, nodes[i + 1]]);
  return (
    <div className="relative h-56 w-full rounded-lg overflow-hidden border border-gray-800 bg-black/40">
      <WebGLGate>
        <SceneCanvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
          <color attach="background" args={[0, 0, 0]} />
          <ambientLight intensity={0.5} />
          <directionalLight position={[3, 3, 2]} intensity={0.7} />
          <Suspense fallback={null}>
            <Links points={links} />
            <Node position={nodes[0]} color="#34D399" label="Beginner" />
            <Node position={nodes[1]} color="#22D3EE" label="Core" />
            <Node position={nodes[2]} color="#60A5FA" label="Intermediate" />
            <Node position={nodes[3]} color="#A78BFA" label="Advanced" />
            <Sparkles count={40} scale={[4.5, 2.5, 1]} size={1.5} speed={0.5} />
          </Suspense>
          <OrbitControls enablePan={false} enableZoom={false} />
        </SceneCanvas>
      </WebGLGate>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
    </div>
  );
};

export default ThreeRoadmapPreview;
