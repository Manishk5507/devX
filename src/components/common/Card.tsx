import React from 'react';
import clsx from 'clsx';
import { motion, type HTMLMotionProps } from 'framer-motion';

interface CardProps extends HTMLMotionProps<'div'> {
  interactive?: boolean;
}

export const Card: React.FC<CardProps> = ({ interactive = false, className, children, ...rest }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-10% 0px' }}
    whileHover={interactive ? { y: -2 } : undefined}
    transition={{ duration: 0.3, ease: 'easeOut' }}
    className={clsx(
      'rounded-lg border border-gray-800 bg-gray-900/60 p-4 shadow-sm will-change-transform',
      interactive && 'hover:shadow-lg hover:border-brand-600 cursor-pointer',
      className
    )}
    {...rest}
  >
    {children}
  </motion.div>
);

export default Card;
