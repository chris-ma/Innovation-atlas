export type StageSlug = 'discover' | 'validate' | 'launch' | 'scale';
export type StageState = 'completed' | 'active' | 'locked';

export type Studio = {
  id: string;
  name: string;
  tagline: string;
  status: 'active' | 'paused' | 'archived';
  currentStage: StageSlug;
  memberCount: number;
};

export type CriterionDatum = {
  id: string;
  checked: boolean;
  active?: boolean;
  preRegistered?: boolean;
  weight: number;
  title: string;
  description: string;
  statusLabel: string;
  statusTone: 'positive' | 'neutral' | 'warning';
  score: string;
  scoreMax: number;
  scoreTone: 'forest' | 'charcoal';
};

export type FunnelRow = { label: string; value: string; barPercent: number; barColor: 'stone' | 'forest' | 'moss' | 'black' };
export type PriceRow = { label: string; percent: string; barPercent: number; emphasis?: boolean; thresholdMarker?: boolean };

export type DemandData = {
  panelTitle: string;
  panelSubtitle: string;
  badgeLabel: string;
  funnelLabel: string;
  funnelHeadline: string;
  funnelThreshold: string;
  funnel: FunnelRow[];
  funnelNote: string;
  ladderLabel: string;
  priceLadderHeadline: string;
  priceLadderSub: string;
  priceLadder: PriceRow[];
  priceLadderNote: string;
  displacementLabel: string;
  displacementHeadline: string;
  displacementSub: string;
  displacementNote: string;
  displacementChainNote: string;
};

export type EvidenceStat = { id: string; label: string; value: string; sub: string };
export type NoteItem = { id: string; authorName: string; body: string; timeAgo: string };
export type ProgressStep = { label: string; state: 'completed' | 'active' | 'upcoming'; barPercent: number };

export type FrameworkIconKey = 'landing' | 'interview' | 'pricing' | 'smoke' | 'concierge' | 'generic';

export type LibraryItemType = 'method' | 'template' | 'case_study' | 'article' | 'playbook';

export type LibraryItem = {
  id: string;
  type: LibraryItemType;
  title: string;
  description: string;
  iconKey: FrameworkIconKey;
  tags: string[];
  recommendedStages: StageSlug[];
};

export type GateCriteriaData = {
  intro: string;
  metCount: number;
  totalCount: number;
  falsifiableMet: number;
  falsifiableTotal: number;
  measuredLabel: string;
  foundationLabel: string;
  measured: CriterionDatum[];
  foundation: CriterionDatum[];
};

export type NextStepData = {
  eyebrow: string;
  title: string;
  description: string;
  estimatedTime: string;
  ctaLabel: string;
};

export type StageData = {
  slug: StageSlug;
  state: StageState;
  title: string;
  subtitle: string;
  confidencePercent: number;
  gateSummaryText: string;
  gateSummaryFlag: string;
  gateCriteria: GateCriteriaData;
  demand: DemandData;
  nextStep: NextStepData;
  evidence: EvidenceStat[];
  evidenceIntro: string;
  notes: NoteItem[];
  knowns: string[];
  unknowns: string[];
  railNote: string;
  lockedReasonStage?: StageSlug;
};
