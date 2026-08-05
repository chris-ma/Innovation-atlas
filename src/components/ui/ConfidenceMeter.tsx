type ConfidenceMeterProps = {
  percent: number;
  className?: string;
  showLabel?: boolean;
};

export default function ConfidenceMeter({ percent, className = '', showLabel = true }: ConfidenceMeterProps) {
  return (
    <div className={`flex h-5 items-center gap-3 ${className}`}>
      <div className="h-[5px] min-w-px flex-1 overflow-hidden rounded-full bg-stone">
        <div className="h-[5px] rounded-full bg-forest" style={{ width: `${percent}%` }} />
      </div>
      {showLabel && <p className="shrink-0 text-[11.5px] font-medium text-charcoal">{percent}%</p>}
    </div>
  );
}
