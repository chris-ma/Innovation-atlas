import StageNode from '../ui/StageNode';

const steps: { label: string; sub: string; state: 'completed' | 'active' | 'upcoming' }[] = [
  { label: 'Discover', sub: 'Completed', state: 'completed' },
  { label: 'Validate', sub: 'In Progress', state: 'active' },
  { label: 'Launch', sub: 'Upcoming', state: 'upcoming' },
  { label: 'Scale', sub: 'Upcoming', state: 'upcoming' },
];

export default function JourneyStepper() {
  return (
    <div className="relative flex w-full items-start">
      <div className="absolute top-[13px] right-[12.5%] left-[12.5%] h-px bg-stone" />
      {steps.map((step, i) => (
        <div key={step.label} className="flex flex-1 flex-col items-center gap-2 sm:gap-2.5">
          <StageNode state={step.state} index={i + 1} />
          <div className="flex flex-col items-center gap-0.5 px-1 text-center">
            <p
              className={`text-[11px] leading-[15px] text-charcoal sm:text-[13px] sm:leading-[18px] ${step.state === 'active' ? 'font-semibold' : 'font-medium'}`}
            >
              {step.label}
            </p>
            <p className="hidden text-[10px] leading-[14px] text-graphite sm:block">{step.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
