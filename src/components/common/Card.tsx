import React from 'react';
import clsx from 'clsx';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export const Card: React.FC<CardProps> = ({ interactive = false, className, children, ...rest }) => (
  <div
    className={clsx(
      'rounded-lg border border-gray-800 bg-gray-900/60 p-4 shadow-sm',
      interactive && 'transition hover:shadow-lg hover:border-brand-600 cursor-pointer',
      className
    )}
    {...rest}
  >
    {children}
  </div>
);

export default Card;
