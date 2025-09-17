import React from 'react';
import { motion, useMotionValue, useSpring, useTransform, type HTMLMotionProps, type MotionStyle } from 'framer-motion';

interface Tilt3DProps extends Omit<HTMLMotionProps<'div'>, 'style'> {
  maxTilt?: number; // degrees
  scale?: number;
  style?: MotionStyle;
}

const Tilt3D: React.FC<Tilt3DProps> = ({ maxTilt = 10, scale = 1.02, children, style, ...rest }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 15 });
  const sy = useSpring(y, { stiffness: 150, damping: 15 });
  const rotateX = useTransform(sy, [-100, 100], [maxTilt, -maxTilt]);
  const rotateY = useTransform(sx, [-100, 100], [-maxTilt, maxTilt]);

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', ...style }}
      whileHover={{ scale }}
      onMouseMove={(e) => {
        const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
        sx.set(e.clientX - rect.left - rect.width / 2);
        sy.set(e.clientY - rect.top - rect.height / 2);
      }}
      onMouseLeave={() => {
        sx.set(0); sy.set(0);
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

export default Tilt3D;
