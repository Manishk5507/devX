import React from 'react';
import clsx from 'clsx';
import { motion, type HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'ghost';
}

const base = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-ring disabled:opacity-50 disabled:cursor-not-allowed text-sm px-4 py-2';

const variants: Record<string, string> = {
  primary: 'bg-brand-600 hover:bg-brand-700 text-white',
  secondary: 'bg-gray-700 hover:bg-gray-600 text-white',
  ghost: 'bg-transparent hover:bg-gray-800 text-gray-200'
};

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', className, disabled, ...rest }) => (
  <motion.button
    whileHover={disabled ? undefined : { scale: 1.03 }}
    whileTap={disabled ? undefined : { scale: 0.98 }}
    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    className={clsx(base, variants[variant], className)}
    disabled={disabled}
    {...rest}
  />
);

export default Button;
