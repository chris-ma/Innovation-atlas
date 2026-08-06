import CriterionCard from '../ui/CriterionCard';
import type { GateCriteriaData } from '../../types/studio';

type GateCriteriaSectionProps = {
  data: GateCriteriaData;
};

export default function GateCriteriaSection({ data }: GateCriteriaSectionProps) {
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex w-full flex-wrap items-center justify-between gap-2">
        <div className="flex flex-col gap-[3px]">
          <p className="text-[13.5px] font-semibold text-charcoal">Gate criteria</p>
          <p className="text-[11px] text-graphite">{data.intro}</p>
        </div>
        <p className="text-[11.5px] font-semibold whitespace-nowrap text-charcoal">
          {data.metCount} of {data.totalCount} met · falsifiable {data.falsifiableMet} of {data.falsifiableTotal}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-[8.5px] font-semibold tracking-[0.8px] text-forest">{data.measuredLabel}</p>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {data.measured.map((c) => (
            <CriterionCard key={c.id} size="md" active={c.active} {...c} />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-[8.5px] font-semibold tracking-[0.8px] text-graphite">{data.foundationLabel}</p>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {data.foundation.map((c) => (
            <CriterionCard key={c.id} size="sm" {...c} />
          ))}
        </div>
      </div>
    </div>
  );
}
