import React from 'react';
import { TierItem } from '../types';

interface RoadmapVisualizerProps {
  tiers: { beginner: TierItem[]; intermediate: TierItem[]; advanced: TierItem[] };
}

// Simple placeholder layout; can be replaced with 3D/animated graph later
const RoadmapVisualizer: React.FC<RoadmapVisualizerProps> = ({ tiers }) => {
  return (
    <div className="grid md:grid-cols-3 gap-6" aria-label="Skill roadmap">
      {Object.entries(tiers).map(([level, items]) => (
        <div key={level} className="space-y-3" aria-labelledby={`heading-${level}`}>
          <h3 id={`heading-${level}`} className="font-semibold capitalize text-brand-500">
            {level}
          </h3>
          <ul className="space-y-2 text-sm">
            {items.map(i => (
              <li key={i.id} className="border border-gray-800 rounded p-2 bg-gray-900/50">
                <p className="font-medium">{i.title}</p>
                <p className="text-xs text-gray-400">{i.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default RoadmapVisualizer;
