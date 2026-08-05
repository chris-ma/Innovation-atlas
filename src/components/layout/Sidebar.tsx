import { LogoMark } from '../../assets/icons';
import type { IconKind } from '../ui/Icon';
import NavItem from '../ui/NavItem';
import SectionLabel from '../ui/SectionLabel';

type NavEntry = {
  title: string;
  description?: string;
  icon: IconKind;
  active?: boolean;
};

const journeyNav: NavEntry[] = [
  { title: 'Discover', description: 'Understand the problem', icon: 'ring' },
  { title: 'Validate', description: 'Test the assumptions', icon: 'dot', active: true },
  { title: 'Launch', description: 'Ship the MVP', icon: 'tri' },
  { title: 'Scale', description: 'Grow what works', icon: 'diamond' },
];

const studioNav: NavEntry[] = [
  { title: 'Projects', icon: 'lines' },
  { title: 'Evidence', icon: 'square' },
  { title: 'Companion', icon: 'ring' },
];

const libraryNav: NavEntry[] = [
  { title: 'Methods', icon: 'lines' },
  { title: 'Templates', icon: 'square' },
  { title: 'Case Studies', icon: 'lines' },
  { title: 'Articles', icon: 'lines' },
  { title: 'Playbooks', icon: 'square' },
];

export default function Sidebar() {
  return (
    <aside className="flex h-full w-[196px] shrink-0 flex-col border-r border-stone bg-bone px-3.5 pt-5 pb-3.5">
      <div className="mb-1.5 flex items-center gap-2 pb-1.5 pl-2.5">
        <LogoMark className="h-[13px] w-[15px] shrink-0 text-charcoal" />
        <p className="text-[13px] font-semibold tracking-[1.8px] text-charcoal">ATLAS</p>
      </div>

      <NavItem title="Desk" iconKind="square" />

      <SectionLabel>JOURNEY</SectionLabel>
      {journeyNav.map((item) => (
        <NavItem key={item.title} title={item.title} description={item.description} iconKind={item.icon} active={item.active} />
      ))}

      <SectionLabel>STUDIO</SectionLabel>
      {studioNav.map((item) => (
        <NavItem key={item.title} title={item.title} iconKind={item.icon} />
      ))}

      <SectionLabel>LIBRARY</SectionLabel>
      {libraryNav.map((item) => (
        <NavItem key={item.title} title={item.title} iconKind={item.icon} />
      ))}

      <div className="flex-1" />

      <div className="flex items-center gap-2.5 border-t border-stone px-2.5 pt-3.5 pb-0.5">
        <div className="size-[26px] shrink-0 rounded-full bg-stone" />
        <div className="flex min-w-0 flex-1 flex-col gap-px">
          <p className="truncate text-[11.5px] font-medium text-charcoal">Christopher</p>
          <p className="truncate text-[10px] text-graphite">Pro Plan</p>
        </div>
        <p className="shrink-0 text-[13px] text-graphite">›</p>
      </div>
    </aside>
  );
}
