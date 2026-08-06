import {
  ConciergeIcon,
  GenericLibraryIcon,
  InterviewIcon,
  LandingPageIcon,
  PricingIcon,
  SmokeTestIcon,
} from '../../assets/icons';
import type { FrameworkIconKey } from '../../types/studio';

export const FRAMEWORK_ICONS: Record<FrameworkIconKey, (props: { className?: string }) => React.JSX.Element> = {
  landing: LandingPageIcon,
  interview: InterviewIcon,
  pricing: PricingIcon,
  smoke: SmokeTestIcon,
  concierge: ConciergeIcon,
  generic: GenericLibraryIcon,
};
