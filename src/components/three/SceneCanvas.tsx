/* eslint-disable react/no-unknown-property */
import React from 'react';
import { Canvas, type CanvasProps } from '@react-three/fiber';

export interface SceneCanvasProps extends Omit<CanvasProps, 'children'> {
  children: React.ReactNode;
}

export const SceneCanvas: React.FC<SceneCanvasProps> = ({ children, ...rest }) => {
  const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <Canvas
      dpr={[1, 2]}
      shadows
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      frameloop={prefersReduced ? 'demand' : 'always'}
      {...rest}
    >
      {children}
    </Canvas>
  );
};

export default SceneCanvas;
