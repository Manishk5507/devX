import React from 'react';
import { motion } from 'framer-motion';
import { TierItem } from '../types';

interface RoadmapVisualizerProps {
  tiers: { beginner: TierItem[]; intermediate: TierItem[]; advanced: TierItem[] };
}

// Simple placeholder layout; can be replaced with 3D/animated graph later
const RoadmapVisualizer: React.FC<RoadmapVisualizerProps> = ({ tiers }) => {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.06 } }
  };
  const item = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } };

  return (
    <motion.div
      className="grid md:grid-cols-3 gap-6"
      aria-label="Skill roadmap"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-10% 0px' }}
    >
      {Object.entries(tiers).map(([level, items]) => (
        <div key={level} className="space-y-3" aria-labelledby={`heading-${level}`}>
          <h3 id={`heading-${level}`} className="font-semibold capitalize text-brand-500">
            {level}
          </h3>
          <motion.ul className="space-y-2 text-sm" variants={container}>
            {items.map(i => (
              <motion.li
                key={i.id}
                className="border border-gray-800 rounded p-2 bg-gray-900/50"
                variants={item}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
              >
                <p className="font-medium">{i.title}</p>
                <p className="text-xs text-gray-400">{i.desc}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      ))}
    </motion.div>
  );
};

export default RoadmapVisualizer;
