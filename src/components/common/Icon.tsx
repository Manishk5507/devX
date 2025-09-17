import React from 'react';

interface IconProps extends React.SVGAttributes<SVGElement> {
  name: 'bookmark' | 'code' | 'arrow-right';
  size?: number;
}

const paths: Record<string, string> = {
  bookmark: 'M5 3a2 2 0 0 0-2 2v14l5.5-3 5.5 3V5a2 2 0 0 0-2-2H5z',
  code: 'M8 17l-5-5 5-5m8 10l5-5-5-5',
  'arrow-right': 'M5 12h14M13 5l7 7-7 7'
};

export const Icon: React.FC<IconProps> = ({ name, size = 20, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...rest}
  >
    <path d={paths[name]} />
  </svg>
);

export default Icon;
