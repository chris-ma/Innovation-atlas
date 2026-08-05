type StatTileProps = {
  label: string;
  value: string;
  sub: string;
  className?: string;
};

export default function StatTile({ label, value, sub, className = '' }: StatTileProps) {
  return (
    <div className={`flex flex-col gap-[5px] rounded-[10px] border border-stone bg-bone px-[15px] py-[14px] ${className}`}>
      <p className="text-[10px] leading-[14px] text-graphite">{label}</p>
      <p className="font-serif text-[22px] leading-[26px] text-charcoal">{value}</p>
      <p className="text-[9.5px] leading-[13px] text-graphite">{sub}</p>
    </div>
  );
}
