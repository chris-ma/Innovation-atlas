import type { ButtonHTMLAttributes } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'solid' | 'outline';
};

export default function Button({ variant = 'solid', className = '', children, ...rest }: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-1.5 rounded-[7px] px-3.5 py-2 text-[11px] font-medium transition-colors';
  const styles =
    variant === 'outline'
      ? 'border border-stone text-graphite hover:bg-stone/20'
      : 'bg-charcoal text-white hover:bg-charcoal/90';

  return (
    <button className={`${base} ${styles} ${className}`} {...rest}>
      {children}
    </button>
  );
}
