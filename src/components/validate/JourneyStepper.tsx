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
      <div className="absolute top-[13px] right-[131.25px] left-[131.25px] h-px bg-stone" />
      {steps.map((step, i) => (
        <div key={step.label} className="flex flex-1 flex-col items-center gap-2.5">
          <StageNode state={step.state} index={i + 1} />
          <div className="flex flex-col items-center gap-0.5 text-center">
            <p className={`text-[13px] leading-[18px] text-charcoal ${step.state === 'active' ? 'font-semibold' : 'font-medium'}`}>
              {step.label}
            </p>
            <p className="text-[10px] leading-[14px] text-graphite">{step.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
