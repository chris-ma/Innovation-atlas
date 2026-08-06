type GateSummaryProps = {
  summaryText: string;
  flagText: string;
  resolutionLabel?: string;
};

export default function GateSummary({ summaryText, flagText, resolutionLabel = 'Iterate' }: GateSummaryProps) {
  return (
    <div className="flex w-full flex-col gap-2.5 rounded-[8px] bg-sand px-[18px] py-[15px]">
      <div className="flex w-full flex-wrap items-center gap-3.5">
        <p className="shrink-0 text-[8.5px] font-semibold tracking-[0.8px] text-graphite">COMPUTED</p>
        <p className="min-w-[220px] flex-1 text-[11px] leading-[15px] text-charcoal">{summaryText}</p>
        <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-black/25 py-1.5 pr-3 pl-2.5">
          <span className="text-[11px] font-semibold text-black">↻</span>
          <span className="text-[11px] font-semibold whitespace-nowrap text-black">{resolutionLabel}</span>
        </div>
      </div>
      <div className="flex w-full items-start gap-2.5 border-t border-charcoal pt-2.5">
        <p className="text-[11px] font-semibold text-black">!</p>
        <p className="flex-1 text-[10.5px] leading-[15px] text-charcoal">{flagText}</p>
      </div>
    </div>
  );
}
