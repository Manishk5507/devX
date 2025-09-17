import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { FieldData } from '../types';
import { loadField } from '../services/resourcesService';
import RoadmapVisualizer from '../components/RoadmapVisualizer';
import ThreeRoadmapPreview from '../components/ThreeRoadmapPreview';
import ResourceCard from '../components/ResourceCard';
import ProjectCard from '../components/ProjectCard';
import Quiz from '../components/Quiz';
import LiveEditor from '../components/LiveEditor';
import { formatHours } from '../utils/helpers';

const FieldPage: React.FC = () => {
  const { id } = useParams();
  const [data, setData] = useState<FieldData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    loadField(id)
      .then(setData)
      .catch(() => setError('Field not found'));
  }, [id]);

  if (error) return <p className="text-red-400" role="alert">{error}</p>;
  if (!data) return <p>Loading...</p>;

  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <h2 className="text-2xl font-bold">{data.title}</h2>
        <p className="text-sm text-gray-400 max-w-2xl">{data.summary}</p>
      </header>

      <section className="space-y-4" aria-label="Roadmap">
        <h3 className="font-semibold text-lg">Roadmap</h3>
        <ThreeRoadmapPreview />
        <RoadmapVisualizer tiers={data.tiers} />
      </section>

      <section className="space-y-4" aria-label="Tier details">
        <h3 className="font-semibold text-lg">What to Learn</h3>
        <div className="grid md:grid-cols-3 gap-6 text-sm">
          {Object.entries(data.tiers).map(([tier, items]) => (
            <div key={tier} className="space-y-2">
              <h4 className="font-semibold capitalize text-brand-500">{tier}</h4>
              <ul className="space-y-1">
                {items.map((it: import('../types').TierItem) => (
                  <li key={it.id} className="flex justify-between gap-2">
                    <span>{it.title}</span>
                    <span className="text-gray-500">{formatHours(it.hours)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4" aria-label="Resources">
        <h3 className="font-semibold text-lg">Resources</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {data.resources.map(r => (
            <ResourceCard key={r.title} resource={r} />
          ))}
        </div>
      </section>

      <section className="space-y-4" aria-label="Projects">
        <h3 className="font-semibold text-lg">Projects</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {data.projects.map(p => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </section>

      <section className="space-y-4" aria-label="Live Try">
        <h3 className="font-semibold text-lg">Try Some Code</h3>
        <LiveEditor />
      </section>

      <section className="space-y-4" aria-label="Quiz">
        <h3 className="font-semibold text-lg">Quick Quiz</h3>
        <Quiz questions={data.quiz} fieldId={data.id} />
      </section>
    </div>
  );
};

export default FieldPage;
