export type IconKind = 'ring' | 'dot' | 'square' | 'diamond' | 'lines' | 'bars' | 'tri';

type IconProps = {
  kind?: IconKind;
  className?: string;
};

export default function Icon({ kind = 'ring', className = 'size-3.5' }: IconProps) {
  return (
    <span className={`relative inline-block shrink-0 text-charcoal ${className}`}>
      <svg viewBox="0 0 14 14" fill="none" className="size-full">
        {kind === 'ring' && <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.1" />}
        {kind === 'dot' && (
          <>
            <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.1" />
            <circle cx="7" cy="7" r="2.25" fill="currentColor" />
          </>
        )}
        {kind === 'square' && <rect x="1.5" y="1.5" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.1" />}
        {kind === 'diamond' && (
          <rect x="7" y="1.34" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.1" transform="rotate(45 7 5.34)" />
        )}
        {kind === 'lines' && (
          <>
            <rect x="1.5" y="2.4" width="11" height="1.2" rx="0.6" fill="currentColor" />
            <rect x="1.5" y="6.4" width="11" height="1.2" rx="0.6" fill="currentColor" />
            <rect x="1.5" y="10.2" width="7" height="1.2" rx="0.6" fill="currentColor" />
          </>
        )}
        {kind === 'bars' && (
          <>
            <rect x="1.5" y="8" width="2.6" height="4" rx="1" fill="currentColor" />
            <rect x="5.7" y="4.6" width="2.6" height="7.4" rx="1" fill="currentColor" />
            <rect x="9.9" y="1.2" width="2.6" height="10.8" rx="1" fill="currentColor" />
          </>
        )}
        {kind === 'tri' && <path d="M7 2 12.5 12h-11L7 2Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />}
      </svg>
    </span>
  );
}
