export type CriterionDatum = {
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

export const measuredCriteria: CriterionDatum[] = [
  {
    checked: true,
    preRegistered: true,
    weight: 3,
    title: 'Demand test displaces the substitute',
    description: 'Registered 14 Apr · cold traffic, AU fishing forums · n ≥ 1,000 · threshold 15% signup. Result: 21.9% of 1,423.',
    statusLabel: 'CLEARED',
    statusTone: 'positive',
    score: '3.00',
    scoreMax: 3,
    scoreTone: 'forest',
  },
  {
    checked: false,
    active: true,
    preRegistered: true,
    weight: 4,
    title: 'Pricing test, willingness to pay evidenced',
    description: 'Registered 22 Apr · demand-test signups · n ≥ 100 · threshold 8% convert at $29. At 62 responses the test cannot resolve.',
    statusLabel: 'IN FIELD',
    statusTone: 'warning',
    score: '0.00',
    scoreMax: 4,
    scoreTone: 'charcoal',
  },
];

export const foundationCriteria: CriterionDatum[] = [
  {
    checked: true,
    weight: 1,
    title: '15+ concepts produced, converged to 3',
    description: '18 concepts logged, 3 carried forward',
    statusLabel: 'ARTEFACT',
    statusTone: 'neutral',
    score: '1.00',
    scoreMax: 1,
    scoreTone: 'forest',
  },
  {
    checked: true,
    weight: 1,
    title: 'Riskiest assumption named explicitly',
    description: '"Anglers will pay a recurring fee for trip planning insight"',
    statusLabel: 'ARTEFACT',
    statusTone: 'neutral',
    score: '1.00',
    scoreMax: 1,
    scoreTone: 'forest',
  },
];

export type FunnelRow = { label: string; value: string; barPercent: number; barColor: 'stone' | 'forest' | 'moss' | 'black' };

export const demandFunnel: FunnelRow[] = [
  { label: 'Visitors', value: '1,423', barPercent: 100, barColor: 'stone' },
  { label: 'Signups', value: '312', barPercent: 22, barColor: 'forest' },
  { label: 'Priced page views', value: '198', barPercent: 14, barColor: 'moss' },
  { label: 'Responded to price', value: '62', barPercent: 4, barColor: 'black' },
];

export type PriceRow = { label: string; percent: string; barPercent: number; emphasis?: boolean; thresholdMarker?: boolean };

export const priceLadder: PriceRow[] = [
  { label: '$19 / month', percent: '14%', barPercent: 70 },
  { label: '$29 / month', percent: '8%', barPercent: 40, emphasis: true, thresholdMarker: true },
  { label: '$49 / month', percent: '3%', barPercent: 15 },
];

export const evidenceStats = [
  { label: 'Interviews', value: '12', sub: 'Completed' },
  { label: 'Surveys', value: '86', sub: 'Responses' },
  { label: 'Landing Page', value: '1,423', sub: 'Visitors' },
  { label: 'Signups', value: '312', sub: 'Conversions (21.9%)' },
  { label: 'Pricing Test', value: '$29', sub: 'Top price point' },
];

export const knowns = [
  'Anglers struggle to find reliable info',
  'Will pay for trip planning insights',
  'Mobile is the preferred platform',
  'Group trips are common',
];

export const unknowns = ['Right pricing point', 'Retention after first trip', 'Demand in international markets'];

export type ProgressStep = { label: string; state: 'completed' | 'active' | 'upcoming'; barPercent: number };

export const progressSteps: ProgressStep[] = [
  { label: 'Discover', state: 'completed', barPercent: 100 },
  { label: 'Validate', state: 'active', barPercent: 56 },
  { label: 'Launch', state: 'upcoming', barPercent: 0 },
  { label: 'Scale', state: 'upcoming', barPercent: 0 },
];

export const frameworks = [
  { title: 'Landing Page Test', description: 'Validate interest with a landing page.', icon: 'landing' as const },
  { title: 'Customer Interviews', description: 'Talk to real anglers about their needs.', icon: 'interview' as const },
  { title: 'Pricing Test', description: 'Find the right price point for your offer.', icon: 'pricing' as const },
  { title: 'Smoke Test', description: 'Test demand with minimal investment.', icon: 'smoke' as const },
  { title: 'Concierge MVP', description: 'Manually deliver the solution.', icon: 'concierge' as const },
];
