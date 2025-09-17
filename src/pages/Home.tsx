import React, { useEffect, useState } from 'react';
import Card from '../components/common/Card';
import { loadField } from '../services/resourcesService';
import { FieldData } from '../types';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const [webDev, setWebDev] = useState<FieldData | null>(null);

  useEffect(() => {
    loadField('web-dev').then(setWebDev);
  }, []);

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Explore Developer Fields</h2>
        <p className="text-gray-400 text-sm max-w-2xl">An interactive learning explorer. Start with Web Development while we build out other fields.</p>
      </section>
      <section aria-label="Fields list">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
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
        </div>
      </section>
    </div>
  );
};

export default Home;
