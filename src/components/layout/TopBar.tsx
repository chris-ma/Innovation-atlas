import { BellIcon, SearchIcon } from '../../assets/icons';

export default function TopBar() {
  return (
    <div className="flex h-[58px] items-center justify-between pr-6 pl-8">
      <div className="flex items-center gap-1.5 text-graphite">
        <span className="text-xs">←</span>
        <span className="text-[11.5px] font-medium">Back to Studios</span>
      </div>

      <div className="flex items-center gap-3.5">
        <div className="flex h-8 w-[322px] items-center justify-between rounded-[8px] border border-stone bg-white py-[7px] pr-2 pl-[11px]">
          <div className="flex items-center gap-2">
            <SearchIcon className="size-[9px] text-graphite" />
            <span className="text-[11.5px] text-graphite">Search anything...</span>
          </div>
          <div className="flex items-center gap-1 text-[10.5px] text-graphite">
            <span>⌘</span>
            <span>K</span>
          </div>
        </div>
        <BellIcon className="size-4 text-graphite" />
      </div>
    </div>
  );
}
