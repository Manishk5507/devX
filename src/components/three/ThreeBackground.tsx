/* eslint-disable react/no-unknown-property */
import React, { useMemo, useRef } from 'react';
import { Points, PointMaterial, Stars, OrbitControls } from '@react-three/drei';
import { useFrame, extend } from '@react-three/fiber';
import * as THREE from 'three';
import SceneCanvas from './SceneCanvas';
import WebGLGate from './WebGLGate';
import useUIStore from '../../stores/uiStore';

// Simple aurora shader material
class AuroraMaterial extends THREE.ShaderMaterial {
  constructor() {
    super({
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uColor1: { value: new THREE.Color('#22d3ee') },
        uColor2: { value: new THREE.Color('#a78bfa') }
      },
      vertexShader: `
        varying vec2 vUv;
        void main(){
          vUv = uv;
          vec3 pos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos,1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uTime; 
        uniform vec3 uColor1; 
        uniform vec3 uColor2;
        float noise(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453123); }
        float smoothNoise(vec2 p){
          vec2 i = floor(p);
          vec2 f = fract(p);
          float a = noise(i);
          float b = noise(i + vec2(1.0, 0.0));
          float c = noise(i + vec2(0.0, 1.0));
          float d = noise(i + vec2(1.0, 1.0));
          vec2 u = f*f*(3.0-2.0*f);
          return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
        }
        void main(){
          vec2 uv = vUv * vec2(1.0, 0.6) + vec2(0.0, uTime*0.02);
          float n = smoothNoise(uv*4.0) * 0.7 + smoothNoise(uv*8.0) * 0.3;
          vec3 col = mix(uColor1, uColor2, n);
          float vignette = smoothstep(1.0, 0.2, distance(vUv, vec2(0.5)));
          gl_FragColor = vec4(col, 0.18 * vignette);
        }
      `
    });
  }
}
extend({ AuroraMaterial });

type AuroraMat = THREE.ShaderMaterial & { uniforms: { uTime: { value: number } } };

const AuroraPlane: React.FC = () => {
  const matRef = useRef<AuroraMat | null>(null);
  useFrame(({ clock }) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = clock.elapsedTime;
    }
  });
  return (
    <mesh position={[0, 0, -8]} scale={[20, 12, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      {/* @ts-expect-error - custom material via extend */}
      <auroraMaterial ref={matRef} attach="material" />
    </mesh>
  );
};

const Particles: React.FC = () => {
  const count = 2000;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) arr[i] = (Math.random() - 0.5) * 50;
    return arr;
  }, []);
  const ref = useRef<THREE.Points>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.02;
  });
  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial transparent color="#60A5FA" size={0.02} sizeAttenuation depthWrite={false} />
    </Points>
  );
};

export const ThreeBackground: React.FC = () => {
  const enable3D = useUIStore((s) => s.enable3D);
  const quality = useUIStore((s) => s.quality);
  if (!enable3D) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <WebGLGate>
        <SceneCanvas camera={{ position: [0, 0, 14], fov: 60 }}>
          <color attach="background" args={[0, 0, 0]} />
          <ambientLight intensity={0.15} />
          <directionalLight position={[3, 3, 1]} intensity={0.2} />
          {/* Aurora plane */}
          <AuroraPlane />
          {/* Dynamic particles, density based on quality */}
          {quality === 'high' ? <Particles /> : null}
          <Stars radius={80} depth={30} count={quality === 'high' ? 1200 : 600} factor={2} saturation={0} fade speed={0.4} />
          <OrbitControls enabled={false} />
        </SceneCanvas>
      </WebGLGate>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black" />
    </div>
  );
};

export default ThreeBackground;
