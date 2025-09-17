import React, { useEffect, useState } from 'react';
import Card from '../components/common/Card';
import { loadField } from '../services/resourcesService';
import { FieldData } from '../types';
import { Link } from 'react-router-dom';
import HeroParallax from '../components/HeroParallax';
import Hero3D from '../components/Hero3D';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
  const [webDev, setWebDev] = useState<FieldData | null>(null);

  useEffect(() => {
    loadField('web-dev').then(setWebDev);
  }, []);

  return (
    <div className="space-y-10">
      {/* Try WebGL hero; if no WebGL, the component renders null and parallax remains the visual hero */}
      <div className="relative">
        <Hero3D />
        <div className="absolute inset-0 pointer-events-none" aria-hidden />
      </div>
      <HeroParallax />
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Explore Developer Fields</h2>
        <p className="text-gray-400 text-sm max-w-2xl">An interactive learning explorer. Start with Web Development while we build out other fields.</p>
      </section>
      <section aria-label="Fields list">
        <motion.div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6" initial="hidden" whileInView="show" viewport={{ once: true }}>
          <Link to="/field/web-dev" aria-label="Web Development field">
            <Card interactive className="h-full">
              <h3 className="font-semibold mb-1">Web Development</h3>
              <p className="text-xs text-gray-400 line-clamp-3">{webDev?.summary || 'Loading...'}</p>
            </Card>
          </Link>
          <Card className="opacity-40 flex flex-col" aria-disabled="true">
            <h3 className="font-semibold mb-1">More Fields Coming</h3>
            <p className="text-xs text-gray-400">Web3 • DevOps • AI/ML • InfoSec</p>
          </Card>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
