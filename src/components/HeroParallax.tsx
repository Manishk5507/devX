import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const HeroParallax: React.FC = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(y, { stiffness: 120, damping: 20 });
  const rotateX = useTransform(smoothY, [-150, 150], [10, -10]);
  const rotateY = useTransform(smoothX, [-150, 150], [-10, 10]);

  return (
    <motion.div
      className="relative h-64 w-full rounded-xl overflow-hidden border border-gray-800 bg-gradient-to-b from-gray-900 to-black"
      style={{ perspective: 800 }}
      onMouseMove={(e) => {
        const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
        smoothX.set(e.clientX - rect.left - rect.width / 2);
        smoothY.set(e.clientY - rect.top - rect.height / 2);
      }}
      onMouseLeave={() => {
        smoothX.set(0);
        smoothY.set(0);
      }}
    >
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        transition={{ type: 'spring', stiffness: 150, damping: 15 }}
      >
        <div className="absolute inset-0" style={{ transform: 'translateZ(40px)' }}>
          <svg className="absolute inset-0 h-full w-full opacity-20" viewBox="0 0 200 200">
            <defs>
              <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#60A5FA" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="90" fill="url(#g)" />
          </svg>
        </div>
        <div className="absolute -inset-10 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.15),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.12),transparent_40%)]" style={{ transform: 'translateZ(20px)' }} />
        <div className="absolute inset-x-0 bottom-0 p-6" style={{ transform: 'translateZ(60px)' }}>
          <h1 className="text-xl font-bold">Learn by Exploring</h1>
          <p className="text-sm text-gray-400 max-w-md">Interactive, animated paths to go from zero to productive. Dive into Web Development today.</p>
        </div>
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
    </motion.div>
  );
};

export default HeroParallax;
