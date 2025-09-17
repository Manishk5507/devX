import React from 'react';

const hasWebGL = () => {
  // In test environments (jsdom), canvas.getContext('webgl') is not implemented.
  // Avoid calling it to prevent noisy errors.
  if (typeof process !== 'undefined' && process.env && process.env.JEST_WORKER_ID) return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return !!gl;
  } catch {
    return false;
  }
};

export const WebGLGate: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ok, setOk] = React.useState(false);
  React.useEffect(() => {
    setOk(hasWebGL());
  }, []);
  if (!ok) return null;
  return <>{children}</>;
};

export default WebGLGate;
