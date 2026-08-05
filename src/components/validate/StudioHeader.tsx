import { ShareIcon } from '../../assets/icons';

const AVATAR_COLORS = ['bg-stone', 'bg-sand', 'bg-clay/70', 'bg-moss/70'];

export default function StudioHeader() {
  return (
    <div className="flex w-full flex-col gap-2.5 pt-3">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-3.5">
          <p className="font-serif text-[40px] leading-[46px] text-charcoal">Fish Planner</p>
          <div className="flex items-center gap-1.5 rounded-full border border-stone py-[5px] pr-2.5 pl-3">
            <span className="text-[11.5px] font-medium text-charcoal">Active</span>
            <span className="text-[10px] text-graphite">⌄</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex h-[30px] w-[104px] items-center">
            {AVATAR_COLORS.map((color, i) => (
              <div
                key={i}
                className={`absolute size-[30px] rounded-full border-2 border-bone ${color}`}
                style={{ left: i * 24 }}
              />
            ))}
            <p className="absolute left-[72px] flex size-[30px] items-center justify-center rounded-full border-2 border-bone bg-charcoal text-[10.5px] font-medium text-white">
              +2
            </p>
          </div>
          <button
            type="button"
            className="flex items-center gap-2 rounded-[8px] bg-charcoal py-2.5 pr-[18px] pl-4 text-[12px] font-medium text-white hover:bg-charcoal/90"
          >
            <ShareIcon className="size-[11px]" />
            Share Studio
          </button>
        </div>
      </div>
      <p className="text-[12.5px] leading-[17px] text-graphite">Plan smarter fishing trips. Discover species, locations and conditions.</p>
    </div>
  );
}
