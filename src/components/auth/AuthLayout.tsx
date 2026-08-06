import type { ReactNode } from 'react';
import { LogoMark } from '../../assets/icons';

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
};

export default function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-parchment px-4">
      <div className="flex w-full max-w-[380px] flex-col gap-6 rounded-[12px] border border-stone bg-bone px-7 py-8">
        <div className="flex items-center gap-2">
          <LogoMark className="h-[13px] w-[15px] shrink-0 text-charcoal" />
          <p className="text-[13px] font-semibold tracking-[1.8px] text-charcoal">ATLAS</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <p className="font-serif text-[24px] leading-[30px] text-charcoal">{title}</p>
          <p className="text-[12px] leading-[17px] text-graphite">{subtitle}</p>
        </div>
        {children}
        <p className="text-center text-[11.5px] text-graphite">{footer}</p>
      </div>
    </div>
  );
}
