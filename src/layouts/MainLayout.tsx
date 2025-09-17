import React from 'react';
import ThreeBackground from '../components/three/ThreeBackground';
import useUIStore from '../stores/uiStore';

interface Props { children: React.ReactNode }

const MainLayout: React.FC<Props> = ({ children }) => {
  const enable3D = useUIStore((s) => s.enable3D);
  const toggle3D = useUIStore((s) => s.toggle3D);
  const quality = useUIStore((s) => s.quality);
  const setQuality = useUIStore((s) => s.setQuality);
  return (
    <div className="min-h-screen flex flex-col relative">
      <ThreeBackground />
      <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between bg-gray-900/60 backdrop-blur">
        <h1 className="text-lg font-semibold">Developer Fields Explorer</h1>
        <div className="flex items-center gap-4 text-sm">
          <nav aria-label="Main navigation" className="space-x-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/field/web-dev" className="hover:underline">Web Dev</a>
          </nav>
          <div className="h-5 w-px bg-gray-800" />
          <button onClick={toggle3D} className="px-2 py-1 rounded bg-gray-800 hover:bg-gray-700">
            {enable3D ? '3D: On' : '3D: Off'}
          </button>
          <label className="inline-flex items-center gap-2">
            <span>Quality</span>
            <select
              value={quality}
              onChange={(e) => setQuality(e.target.value as 'low' | 'high')}
              className="bg-gray-800 rounded px-2 py-1"
            >
              <option value="low">Low</option>
              <option value="high">High</option>
            </select>
          </label>
        </div>
      </header>
      <main className="flex-1 container mx-auto px-6 py-10 w-full max-w-7xl">
        {children}
      </main>
      <footer className="mt-auto py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Dev Fields Explorer
      </footer>
    </div>
  );
};

export default MainLayout;
