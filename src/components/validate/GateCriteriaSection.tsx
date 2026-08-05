import CriterionCard from '../ui/CriterionCard';
import { foundationCriteria, measuredCriteria } from '../../data/fishPlanner';

export default function GateCriteriaSection() {
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex w-full flex-wrap items-center justify-between gap-2">
        <div className="flex flex-col gap-[3px]">
          <p className="text-[13.5px] font-semibold text-charcoal">Gate criteria</p>
          <p className="text-[11px] text-graphite">Discover named the substitute. This stage tests whether the offer pulls people off it.</p>
        </div>
        <p className="text-[11.5px] font-semibold whitespace-nowrap text-charcoal">3 of 4 met · falsifiable 7 of 9</p>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-[8.5px] font-semibold tracking-[0.8px] text-forest">MEASURED — CAN FAIL</p>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {measuredCriteria.map((c) => (
            <CriterionCard key={c.title} size="md" active={c.active} {...c} />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-[8.5px] font-semibold tracking-[0.8px] text-graphite">FOUNDATION — CANNOT FAIL</p>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {foundationCriteria.map((c) => (
            <CriterionCard key={c.title} size="sm" {...c} />
          ))}
        </div>
      </div>
    </div>
  );
}
