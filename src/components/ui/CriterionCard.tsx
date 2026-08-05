import Tag from './Tag';

type CriterionCardProps = {
  size?: 'md' | 'sm';
  checked: boolean;
  active?: boolean;
  preRegistered?: boolean;
  weight: number;
  title: string;
  description: string;
  statusLabel: string;
  statusTone: 'positive' | 'neutral' | 'warning';
  score: string;
  scoreMax: number;
  scoreTone?: 'forest' | 'charcoal';
};

export default function CriterionCard({
  size = 'md',
  checked,
  active = false,
  preRegistered = false,
  weight,
  title,
  description,
  statusLabel,
  statusTone,
  score,
  scoreMax,
  scoreTone = 'forest',
}: CriterionCardProps) {
  const isMd = size === 'md';

  return (
    <div
      className={`flex h-full flex-1 flex-col rounded-[10px] bg-bone ${isMd ? 'gap-2.5 px-[17px] py-[15px]' : 'gap-2 px-3.5 py-[13px]'} ${
        active ? 'border-[1.4px] border-charcoal' : 'border border-stone'
      }`}
    >
      <div className="flex w-full items-center justify-between">
        <span
          className={`flex size-4 shrink-0 items-center justify-center rounded-[4px] ${
            checked ? 'bg-forest' : 'border-[1.2px] border-charcoal'
          }`}
        >
          {checked && <span className="text-[9px] font-medium text-white">✓</span>}
        </span>
        <div className="flex items-center gap-1.5">
          {preRegistered && <Tag tone="positive">PRE-REGISTERED</Tag>}
          <Tag tone="neutral">WEIGHT {weight}</Tag>
        </div>
      </div>

      <p className={`w-full text-charcoal ${isMd ? 'text-[13px] leading-[18px] font-medium' : 'text-[11.5px] leading-4 font-medium'}`}>
        {title}
      </p>
      <p className={`w-full text-graphite ${isMd ? 'text-[11px] leading-[15px]' : 'text-[10.5px] leading-[15px]'}`}>
        {description}
      </p>

      <div className="flex-1" />

      <div className="flex w-full items-center justify-between">
        <Tag tone={statusTone}>{statusLabel}</Tag>
        <div className="flex items-baseline gap-1 whitespace-nowrap">
          <p className={`font-semibold ${isMd ? 'text-sm' : 'text-[12.5px]'} ${scoreTone === 'forest' ? 'text-forest' : 'text-charcoal'}`}>
            {score}
          </p>
          <p className="text-[9.5px] text-graphite">/ {scoreMax}</p>
        </div>
      </div>
    </div>
  );
}
