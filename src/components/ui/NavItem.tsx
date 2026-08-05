import Icon, { type IconKind } from './Icon';

type NavItemProps = {
  title: string;
  description?: string;
  active?: boolean;
  iconKind?: IconKind;
};

export default function NavItem({ title, description, active = false, iconKind = 'square' }: NavItemProps) {
  return (
    <div
      className={`flex w-full items-center gap-2.5 rounded-[6px] px-2.5 py-[7px] ${
        active ? 'bg-stone' : ''
      } ${description ? 'items-start' : 'items-center'}`}
    >
      <Icon kind={iconKind} className="mt-0.5 size-3.5 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-px overflow-hidden">
        <p className={`w-full truncate text-[12px] leading-[17px] text-charcoal ${active ? 'font-semibold' : 'font-medium'}`}>
          {title}
        </p>
        {description && <p className="w-full truncate text-[10px] leading-[14px] text-graphite">{description}</p>}
      </div>
    </div>
  );
}
