import ConfidenceMeter from '../ui/ConfidenceMeter';

export default function StageHeader() {
  return (
    <div className="flex w-full items-start justify-between">
      <div className="flex flex-col gap-1.5">
        <p className="font-serif text-[27px] leading-8 text-charcoal">Validate</p>
        <p className="text-xs leading-[17px] text-graphite">Test the riskiest assumptions before building.</p>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5">
          <p className="text-[11px] font-medium text-graphite">Stage Confidence · computed</p>
          <span className="size-[11px] rounded-full border border-stone" />
        </div>
        <div className="flex items-center gap-4">
          <p className="font-serif text-[27px] leading-8 text-charcoal">56%</p>
          <ConfidenceMeter percent={56} className="w-[196px]" showLabel={false} />
          <p className="text-[11px] font-medium whitespace-nowrap text-graphite">View evidence →</p>
        </div>
      </div>
    </div>
  );
}
