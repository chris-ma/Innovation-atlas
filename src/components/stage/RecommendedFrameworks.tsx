import { Link } from 'react-router-dom';
import { FRAMEWORK_ICONS } from '../library/frameworkIcons';
import type { LibraryItem } from '../../types/studio';

type RecommendedFrameworksProps = {
  items: LibraryItem[];
  title?: string;
  subtitle?: string;
};

export default function RecommendedFrameworks({
  items,
  title = 'Recommended Frameworks',
  subtitle = 'Tools to help you test before building',
}: RecommendedFrameworksProps) {
  return (
    <div className="flex w-full flex-col gap-3.5">
      <div className="flex w-full flex-col gap-[3px]">
        <div className="flex w-full items-center justify-between">
          <p className="text-[13.5px] font-semibold text-charcoal">{title}</p>
          <Link to="/methods" className="text-[11px] font-medium whitespace-nowrap text-graphite hover:text-charcoal">
            View all frameworks →
          </Link>
        </div>
        <p className="text-[11px] text-graphite">{subtitle}</p>
      </div>
      <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((fw) => {
          const IconComp = FRAMEWORK_ICONS[fw.iconKey];
          return (
            <div key={fw.id} className="flex flex-col gap-2.5 rounded-[10px] border border-stone bg-bone px-3.5 py-3">
              <IconComp className="size-[17px] text-charcoal" />
              <p className="text-xs font-medium text-charcoal">{fw.title}</p>
              <p className="text-[10.5px] leading-[15px] text-graphite">{fw.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
