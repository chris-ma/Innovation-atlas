import ConfidenceMeter from '../ui/ConfidenceMeter';

type StageHeaderProps = {
  title: string;
  subtitle: string;
  confidencePercent: number;
  locked?: boolean;
};

export default function StageHeader({ title, subtitle, confidencePercent, locked = false }: StageHeaderProps) {
  return (
    <div className="flex w-full flex-col items-start gap-5 sm:flex-row sm:justify-between">
      <div className="flex flex-col gap-1.5">
        <p className="font-serif text-[27px] leading-8 text-charcoal">{title}</p>
        <p className="text-xs leading-[17px] text-graphite">{subtitle}</p>
      </div>
      {locked ? (
        <div className="flex items-center gap-1.5 self-start rounded-full border border-stone px-3 py-1.5">
          <span className="text-[10px] text-graphite">🔒</span>
          <span className="text-[11px] font-medium text-graphite">Locked</span>
        </div>
      ) : (
        <div className="flex w-full flex-col gap-2 sm:w-auto">
          <div className="flex items-center gap-1.5">
            <p className="text-[11px] font-medium text-graphite">Stage Confidence · computed</p>
            <span className="size-[11px] rounded-full border border-stone" />
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <p className="font-serif text-[27px] leading-8 text-charcoal">{confidencePercent}%</p>
            <ConfidenceMeter percent={confidencePercent} className="w-full sm:w-[196px]" showLabel={false} />
            <p className="text-[11px] font-medium whitespace-nowrap text-graphite">View evidence →</p>
          </div>
        </div>
      )}
    </div>
  );
}
