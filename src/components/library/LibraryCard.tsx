import { FRAMEWORK_ICONS } from './frameworkIcons';
import Tag from '../ui/Tag';
import type { LibraryItem } from '../../types/studio';

type LibraryCardProps = {
  item: LibraryItem;
};

export default function LibraryCard({ item }: LibraryCardProps) {
  const IconComp = FRAMEWORK_ICONS[item.iconKey];

  return (
    <div className="flex flex-col gap-3 rounded-[10px] border border-stone bg-bone px-4 py-3.5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex size-8 items-center justify-center rounded-[8px] bg-sand">
          <IconComp className="size-4 text-forest" />
        </div>
        {item.tags[0] && <Tag tone="neutral">{item.tags[0].toUpperCase()}</Tag>}
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-[13px] font-medium text-charcoal">{item.title}</p>
        <p className="text-[11px] leading-[16px] text-graphite">{item.description}</p>
      </div>
    </div>
  );
}
