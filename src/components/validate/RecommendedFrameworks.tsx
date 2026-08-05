import {
  ConciergeIcon,
  InterviewIcon,
  LandingPageIcon,
  PricingIcon,
  SmokeTestIcon,
} from '../../assets/icons';
import { frameworks } from '../../data/fishPlanner';

const ICONS = {
  landing: LandingPageIcon,
  interview: InterviewIcon,
  pricing: PricingIcon,
  smoke: SmokeTestIcon,
  concierge: ConciergeIcon,
};

export default function RecommendedFrameworks() {
  return (
    <div className="flex w-full flex-col gap-3.5">
      <div className="flex w-full flex-col gap-[3px]">
        <div className="flex w-full items-center justify-between">
          <p className="text-[13.5px] font-semibold text-charcoal">Recommended Frameworks</p>
          <p className="text-[11px] font-medium whitespace-nowrap text-graphite">View all frameworks →</p>
        </div>
        <p className="text-[11px] text-graphite">Tools to help you test before building</p>
      </div>
      <div className="flex w-full items-stretch gap-3">
        {frameworks.map((fw) => {
          const IconComp = ICONS[fw.icon];
          return (
            <div key={fw.title} className="flex flex-1 flex-col gap-2.5 rounded-[10px] border border-stone bg-bone px-3.5 py-3">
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
