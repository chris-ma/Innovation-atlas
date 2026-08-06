import { Link } from 'react-router-dom';
import Tag from '../ui/Tag';
import type { Studio } from '../../types/studio';

const STAGE_LABEL: Record<Studio['currentStage'], string> = {
  discover: 'Discover',
  validate: 'Validate',
  launch: 'Launch',
  scale: 'Scale',
};

const STATUS_TONE: Record<Studio['status'], 'positive' | 'neutral' | 'warning'> = {
  active: 'positive',
  paused: 'warning',
  archived: 'neutral',
};

type StudioCardProps = {
  studio: Studio;
};

export default function StudioCard({ studio }: StudioCardProps) {
  return (
    <Link
      to={`/studio/${studio.id}`}
      className="flex flex-col gap-3 rounded-[10px] border border-stone bg-bone px-4 py-3.5 transition-colors hover:border-graphite/40"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-[15px] font-medium text-charcoal">{studio.name}</p>
        <Tag tone={STATUS_TONE[studio.status]}>{studio.status.toUpperCase()}</Tag>
      </div>
      <p className="text-[11.5px] leading-[16px] text-graphite">{studio.tagline}</p>
      <div className="flex items-center justify-between text-[10.5px] text-graphite">
        <span>{STAGE_LABEL[studio.currentStage]} stage</span>
        <span>{studio.memberCount} members</span>
      </div>
    </Link>
  );
}
