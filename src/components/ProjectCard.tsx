import React from 'react';
import { ProjectItem } from '../types';
import Card from './common/Card';
import Tilt3D from './Tilt3D';
import Button from './common/Button';
import useBookmark from '../hooks/useBookmark';

interface ProjectCardProps {
  project: ProjectItem;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { isBookmarked, toggle } = useBookmark('project', project.title);

  return (
    <Tilt3D>
    <Card
      interactive
      className="space-y-3"
      aria-label={`Project ${project.title}`}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="font-semibold text-sm">{project.title}</h4>
          <p className="text-xs text-gray-400">{project.desc}</p>
          <p className="text-[10px] mt-1 uppercase tracking-wide text-brand-500 font-semibold">{project.difficulty}</p>
        </div>
        <button
            aria-pressed={isBookmarked}
            onClick={toggle}
            className="text-brand-500 hover:text-brand-400"
            title={isBookmarked ? 'Remove bookmark' : 'Bookmark project'}
          >★</button>
      </div>
      {project.repoTemplate && (
        <Button onClick={() => window.open(project.repoTemplate, '_blank', 'noopener')} variant="secondary">
          Open Template
        </Button>
      )}
  </Card>
  </Tilt3D>
  );
};

export default ProjectCard;
