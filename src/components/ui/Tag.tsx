type TagProps = {
  tone?: 'neutral' | 'positive' | 'warning' | 'info';
  children: React.ReactNode;
  className?: string;
};

const TONE_STYLES: Record<NonNullable<TagProps['tone']>, string> = {
  neutral: 'bg-stone text-graphite',
  positive: 'bg-moss text-forest',
  warning: 'bg-black/[0.32] text-black',
  info: 'bg-ocean text-white',
};

export default function Tag({ tone = 'neutral', children, className = '' }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-[4px] px-2 py-[3px] text-[8.5px] font-semibold tracking-[0.5px] whitespace-nowrap ${TONE_STYLES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
