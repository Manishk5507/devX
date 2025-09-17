import React from 'react';

interface Props { children: React.ReactNode }

const MainLayout: React.FC<Props> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between bg-gray-900/60 backdrop-blur">
        <h1 className="text-lg font-semibold">Developer Fields Explorer</h1>
        <nav aria-label="Main navigation" className="text-sm space-x-4">
          <a href="/" className="hover:underline">Home</a>
          <a href="/field/web-dev" className="hover:underline">Web Dev</a>
        </nav>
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
