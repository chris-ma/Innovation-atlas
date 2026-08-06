import { LogoMark } from '../../assets/icons';
import type { IconKind } from '../ui/Icon';
import NavItem from '../ui/NavItem';
import SectionLabel from '../ui/SectionLabel';
import UserChip from './UserChip';
import { useCurrentStudio } from '../../hooks/useCurrentStudio';

type NavEntry = {
  title: string;
  description?: string;
  icon: IconKind;
  to: string;
};

const studioNav: NavEntry[] = [
  { title: 'Projects', icon: 'lines', to: '/projects' },
  { title: 'Evidence', icon: 'square', to: '/evidence' },
  { title: 'Companion', icon: 'ring', to: '/companion' },
];

const libraryNav: NavEntry[] = [
  { title: 'Methods', icon: 'lines', to: '/methods' },
  { title: 'Templates', icon: 'square', to: '/templates' },
  { title: 'Case Studies', icon: 'lines', to: '/case-studies' },
  { title: 'Articles', icon: 'lines', to: '/articles' },
  { title: 'Playbooks', icon: 'square', to: '/playbooks' },
];

type SidebarProps = {
  open: boolean;
  onClose: () => void;
};

export default function Sidebar({ open, onClose }: SidebarProps) {
  const studioId = useCurrentStudio();

  const journeyNav: NavEntry[] = [
    { title: 'Discover', description: 'Understand the problem', icon: 'ring', to: `/studio/${studioId}/discover` },
    { title: 'Validate', description: 'Test the assumptions', icon: 'dot', to: `/studio/${studioId}/validate` },
    { title: 'Launch', description: 'Ship the MVP', icon: 'tri', to: `/studio/${studioId}/launch` },
    { title: 'Scale', description: 'Grow what works', icon: 'diamond', to: `/studio/${studioId}/scale` },
  ];

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex h-full w-[220px] shrink-0 flex-col overflow-y-auto border-r border-stone bg-bone px-3.5 pt-5 pb-3.5 transition-transform duration-200 lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:w-[196px] lg:translate-x-0 ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="mb-1.5 flex items-center justify-between gap-2 pb-1.5 pl-2.5">
        <div className="flex items-center gap-2">
          <LogoMark className="h-[13px] w-[15px] shrink-0 text-charcoal" />
          <p className="text-[13px] font-semibold tracking-[1.8px] text-charcoal">ATLAS</p>
        </div>
        <button type="button" onClick={onClose} className="p-1 text-graphite lg:hidden" aria-label="Close navigation">
          ×
        </button>
      </div>

      <NavItem title="Desk" iconKind="square" to="/" end />

      <SectionLabel>JOURNEY</SectionLabel>
      {journeyNav.map((item) => (
        <NavItem key={item.title} title={item.title} description={item.description} iconKind={item.icon} to={item.to} />
      ))}

      <SectionLabel>STUDIO</SectionLabel>
      {studioNav.map((item) => (
        <NavItem key={item.title} title={item.title} iconKind={item.icon} to={item.to} />
      ))}

      <SectionLabel>LIBRARY</SectionLabel>
      {libraryNav.map((item) => (
        <NavItem key={item.title} title={item.title} iconKind={item.icon} to={item.to} />
      ))}

      <div className="flex-1" />

      <UserChip />
    </aside>
  );
}
