import LibraryCard from './LibraryCard';
import type { LibraryItem } from '../../types/studio';

type LibraryGridProps = {
  title: string;
  subtitle: string;
  items: LibraryItem[];
};

export default function LibraryGrid({ title, subtitle, items }: LibraryGridProps) {
  return (
    <div className="flex w-full flex-col gap-6 px-4 pt-6 pb-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1.5 pt-3">
        <p className="font-serif text-[28px] leading-[34px] text-charcoal sm:text-[32px]">{title}</p>
        <p className="text-[12.5px] leading-[17px] text-graphite">{subtitle}</p>
      </div>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <LibraryCard key={item.id} item={item} />
        ))}
      </div>
      {items.length === 0 && <p className="text-[12px] text-graphite">Nothing here yet.</p>}
    </div>
  );
}
