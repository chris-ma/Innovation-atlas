import { BellIcon, MenuIcon, SearchIcon, SparkIcon } from '../../assets/icons';

type TopBarProps = {
  onOpenSidebar: () => void;
  onOpenCompanion: () => void;
};

export default function TopBar({ onOpenSidebar, onOpenCompanion }: TopBarProps) {
  return (
    <div className="flex h-[58px] items-center justify-between gap-3 px-4 sm:pr-6 sm:pl-8">
      <div className="flex min-w-0 items-center gap-3">
        <button type="button" onClick={onOpenSidebar} className="shrink-0 p-1 text-graphite lg:hidden" aria-label="Open navigation">
          <MenuIcon className="size-[18px]" />
        </button>
        <div className="hidden items-center gap-1.5 text-graphite sm:flex">
          <span className="text-xs">←</span>
          <span className="text-[11.5px] font-medium whitespace-nowrap">Back to Studios</span>
        </div>
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-end gap-3 sm:gap-3.5">
        <div className="flex h-8 w-full max-w-[322px] items-center justify-between rounded-[8px] border border-stone bg-white py-[7px] pr-2 pl-[11px]">
          <div className="flex min-w-0 items-center gap-2">
            <SearchIcon className="size-[9px] shrink-0 text-graphite" />
            <span className="truncate text-[11.5px] text-graphite">Search anything...</span>
          </div>
          <div className="hidden items-center gap-1 text-[10.5px] text-graphite sm:flex">
            <span>⌘</span>
            <span>K</span>
          </div>
        </div>
        <BellIcon className="size-4 shrink-0 text-graphite" />
        <button type="button" onClick={onOpenCompanion} className="shrink-0 p-1 text-graphite xl:hidden" aria-label="Open Companion">
          <SparkIcon className="size-[18px]" />
        </button>
      </div>
    </div>
  );
}
