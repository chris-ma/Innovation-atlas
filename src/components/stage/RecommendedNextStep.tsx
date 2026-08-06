import { Link } from 'react-router-dom';
import { FlaskIcon } from '../../assets/icons';
import type { NextStepData } from '../../types/studio';

type RecommendedNextStepProps = {
  data: NextStepData;
  to?: string;
};

export default function RecommendedNextStep({ data, to }: RecommendedNextStepProps) {
  const button = (
    <button
      type="button"
      className="shrink-0 rounded-[8px] bg-charcoal px-10 py-[11px] text-[12.5px] font-medium text-white hover:bg-charcoal/90"
    >
      {data.ctaLabel}
    </button>
  );

  return (
    <div className="flex w-full flex-wrap items-center gap-5 rounded-[10px] border border-stone bg-bone px-5 py-[15px]">
      <div className="flex size-[52px] shrink-0 items-center justify-center rounded-[10px] bg-sand">
        <FlaskIcon className="size-6 text-forest" />
      </div>
      <div className="flex min-w-[180px] flex-1 flex-col gap-1">
        <p className="text-[10.5px] font-semibold tracking-[0.4px] text-graphite">{data.eyebrow}</p>
        <p className="font-serif text-[19px] leading-6 font-medium text-charcoal">{data.title}</p>
        <p className="text-[11.5px] leading-4 text-graphite">{data.description}</p>
      </div>
      <div className="flex shrink-0 flex-col items-center gap-1 whitespace-nowrap">
        <p className="text-[10.5px] text-graphite">Estimated time</p>
        <p className="text-[15px] font-medium text-charcoal">{data.estimatedTime}</p>
      </div>
      {to ? <Link to={to}>{button}</Link> : button}
    </div>
  );
}
