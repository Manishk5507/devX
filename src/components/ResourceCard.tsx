import React from 'react';
import { ResourceItem } from '../types';
import Card from './common/Card';
import Icon from './common/Icon';
import Button from './common/Button';
import useBookmark from '../hooks/useBookmark';
import Tilt3D from './Tilt3D';

interface ResourceCardProps {
  resource: ResourceItem;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
  const { isBookmarked, toggle } = useBookmark('resource', resource.title);
  return (
    <Tilt3D>
    <Card
      interactive
      className="flex flex-col gap-3"
      aria-label={`Resource ${resource.title}`}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="font-semibold text-sm">{resource.title}</h4>
          <p className="text-xs text-gray-400 capitalize">{resource.type}</p>
        </div>
        <button
          aria-pressed={isBookmarked}
          onClick={toggle}
          className="text-brand-500 hover:text-brand-400"
          title={isBookmarked ? 'Remove bookmark' : 'Bookmark resource'}
        >
          <Icon name="bookmark" size={18} />
        </button>
      </div>
      <div className="mt-auto flex items-center justify-between">
        <div className="flex gap-1 flex-wrap">
          {resource.tags?.map(t => (
            <span key={t} className="text-[10px] bg-gray-800 px-2 py-0.5 rounded-full text-gray-300">
              {t}
            </span>
          ))}
        </div>
  <Button onClick={() => window.open(resource.url, '_blank', 'noopener')} variant="secondary">Visit</Button>
      </div>
  </Card>
  </Tilt3D>
  );
};

export default ResourceCard;
