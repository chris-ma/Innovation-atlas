import { NavLink } from 'react-router-dom';
import Icon, { type IconKind } from './Icon';

type NavItemProps = {
  title: string;
  description?: string;
  active?: boolean;
  iconKind?: IconKind;
  to?: string;
  end?: boolean;
};

export default function NavItem({ title, description, active = false, iconKind = 'square', to, end }: NavItemProps) {
  const content = (isActive: boolean) => (
    <>
      <Icon kind={iconKind} className="mt-0.5 size-3.5 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-px overflow-hidden">
        <p className={`w-full truncate text-[12px] leading-[17px] text-charcoal ${isActive ? 'font-semibold' : 'font-medium'}`}>{title}</p>
        {description && <p className="w-full truncate text-[10px] leading-[14px] text-graphite">{description}</p>}
      </div>
    </>
  );

  const baseClass = `flex w-full items-center gap-2.5 rounded-[6px] px-2.5 py-[7px] ${description ? 'items-start' : 'items-center'}`;

  if (to) {
    return (
      <NavLink to={to} end={end} className={({ isActive }) => `${baseClass} ${isActive ? 'bg-stone' : 'hover:bg-stone/40'}`}>
        {({ isActive }) => content(isActive)}
      </NavLink>
    );
  }

  return <div className={`${baseClass} ${active ? 'bg-stone' : ''}`}>{content(active)}</div>;
}
