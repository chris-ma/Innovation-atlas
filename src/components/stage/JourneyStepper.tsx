import { Link } from 'react-router-dom';
import StageNode from '../ui/StageNode';
import type { StageSlug } from '../../types/studio';

type Step = { slug: StageSlug; label: string; state: 'completed' | 'active' | 'upcoming' };

type JourneyStepperProps = {
  studioId: string;
  steps: Step[];
};

const SUB_LABEL: Record<Step['state'], string> = { completed: 'Completed', active: 'In Progress', upcoming: 'Upcoming' };

export default function JourneyStepper({ studioId, steps }: JourneyStepperProps) {
  return (
    <div className="relative flex w-full items-start">
      <div className="absolute top-[13px] right-[12.5%] left-[12.5%] h-px bg-stone" />
      {steps.map((step, i) => (
        <Link
          key={step.slug}
          to={`/studio/${studioId}/${step.slug}`}
          className="flex flex-1 flex-col items-center gap-2 sm:gap-2.5"
        >
          <StageNode state={step.state} index={i + 1} />
          <div className="flex flex-col items-center gap-0.5 px-1 text-center">
            <p
              className={`text-[11px] leading-[15px] text-charcoal sm:text-[13px] sm:leading-[18px] ${step.state === 'active' ? 'font-semibold' : 'font-medium'}`}
            >
              {step.label}
            </p>
            <p className="hidden text-[10px] leading-[14px] text-graphite sm:block">{SUB_LABEL[step.state]}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
