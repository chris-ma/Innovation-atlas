import type { NoteItem, ProgressStep, StageData, StageSlug, Studio } from '../types/studio.ts';

export const studios: Studio[] = [
  {
    id: 'fish-planner',
    name: 'Fish Planner',
    tagline: 'Plan smarter fishing trips. Discover species, locations and conditions.',
    status: 'active',
    currentStage: 'validate',
    memberCount: 6,
  },
  {
    id: 'trailhead',
    name: 'Trailhead',
    tagline: 'Turn-by-turn trip planning for weekend hikers.',
    status: 'active',
    currentStage: 'discover',
    memberCount: 3,
  },
  {
    id: 'ledger',
    name: 'Ledger',
    tagline: 'Expense tracking built for two-person households.',
    status: 'paused',
    currentStage: 'launch',
    memberCount: 4,
  },
];

export function getStudio(studioId: string): Studio | undefined {
  return studios.find((s) => s.id === studioId);
}

const STAGE_ORDER: StageSlug[] = ['discover', 'validate', 'launch', 'scale'];
const STAGE_LABEL: Record<StageSlug, string> = { discover: 'Discover', validate: 'Validate', launch: 'Launch', scale: 'Scale' };

function emptyStageData(slug: StageSlug, title: string, subtitle: string, lockedReasonStage?: StageSlug): StageData {
  return {
    slug,
    state: 'locked',
    title,
    subtitle,
    confidencePercent: 0,
    gateSummaryText: '',
    gateSummaryFlag: '',
    gateCriteria: { intro: '', metCount: 0, totalCount: 0, falsifiableMet: 0, falsifiableTotal: 0, measuredLabel: '', foundationLabel: '', measured: [], foundation: [] },
    demand: {
      panelTitle: '',
      panelSubtitle: '',
      badgeLabel: '',
      funnelLabel: '',
      funnelHeadline: '',
      funnelThreshold: '',
      funnel: [],
      funnelNote: '',
      ladderLabel: '',
      priceLadderHeadline: '',
      priceLadderSub: '',
      priceLadder: [],
      priceLadderNote: '',
      displacementLabel: '',
      displacementHeadline: '',
      displacementSub: '',
      displacementNote: '',
      displacementChainNote: '',
    },
    nextStep: { eyebrow: '', title: '', description: '', estimatedTime: '', ctaLabel: '' },
    evidence: [],
    evidenceIntro: '',
    notes: [],
    knowns: [],
    unknowns: [],
    railNote: 'Not measured until this stage starts.',
    lockedReasonStage,
  };
}

const fishPlannerDiscoverNotes: NoteItem[] = [
  {
    id: 'note-discover-1',
    authorName: 'Christopher',
    body: 'Charter captains echoed the same complaint independently — feels like more than an individual pain point.',
    timeAgo: '9 days ago',
  },
];

const fishPlannerValidateNotes: NoteItem[] = [
  {
    id: 'note-validate-1',
    authorName: 'Christopher',
    body: 'Spoke with charter captains in QLD. They confirmed demand for planning tools.',
    timeAgo: '2 days ago',
  },
];

const fishPlannerDiscover: StageData = {
  slug: 'discover',
  state: 'completed',
  title: 'Discover',
  subtitle: 'Understand the problem before you build anything.',
  confidencePercent: 100,
  gateSummaryText:
    '6.00 of 6 weighted points = 100% confidence. The problem is real, urgent, and the substitute is named — everything Validate needs to run its demand test.',
  gateSummaryFlag: 'Discover closed on schedule — no runway pressure carried into Validate.',
  gateCriteria: {
    intro: 'Find a real, underserved problem and name the substitute people already use to solve it.',
    metCount: 4,
    totalCount: 4,
    falsifiableMet: 6,
    falsifiableTotal: 6,
    measuredLabel: 'MEASURED — CAN FAIL',
    foundationLabel: 'FOUNDATION — CANNOT FAIL',
    measured: [
      {
        id: 'discover-m1',
        checked: true,
        preRegistered: true,
        weight: 3,
        title: 'Problem interviews confirm real pain',
        description: 'Registered 2 Mar · 22 cold outreach interviews · threshold 50% report active workaround. Result: 68% of 22.',
        statusLabel: 'CLEARED',
        statusTone: 'positive',
        score: '3.00',
        scoreMax: 3,
        scoreTone: 'forest',
      },
      {
        id: 'discover-m2',
        checked: true,
        preRegistered: true,
        weight: 3,
        title: 'Audience segment converges on one substitute',
        description: 'Registered 9 Mar · same interview pool · threshold 40% name the same substitute. Result: 71% named spreadsheets.',
        statusLabel: 'CLEARED',
        statusTone: 'positive',
        score: '3.00',
        scoreMax: 3,
        scoreTone: 'forest',
      },
    ],
    foundation: [
      {
        id: 'discover-f1',
        checked: true,
        weight: 1,
        title: '10+ problem interviews completed',
        description: '22 interviews logged, 14 in the target segment',
        statusLabel: 'ARTEFACT',
        statusTone: 'neutral',
        score: '1.00',
        scoreMax: 1,
        scoreTone: 'forest',
      },
      {
        id: 'discover-f2',
        checked: true,
        weight: 1,
        title: 'Substitute named explicitly',
        description: '"Anglers currently track trips in shared spreadsheets and group chats"',
        statusLabel: 'ARTEFACT',
        statusTone: 'neutral',
        score: '1.00',
        scoreMax: 1,
        scoreTone: 'forest',
      },
    ],
  },
  demand: {
    panelTitle: 'Problem Signal',
    panelSubtitle: 'Is the problem real, urgent, and are people already solving it some other way?',
    badgeLabel: 'SUBSTITUTE CONFIRMED',
    funnelLabel: 'INTERVIEW FUNNEL',
    funnelHeadline: '68%',
    funnelThreshold: 'threshold 50%',
    funnel: [
      { label: 'Outreach sent', value: '240', barPercent: 100, barColor: 'stone' },
      { label: 'Interviews booked', value: '34', barPercent: 14, barColor: 'forest' },
      { label: 'Pain confirmed', value: '23', barPercent: 10, barColor: 'moss' },
      { label: 'Substitute named', value: '16', barPercent: 7, barColor: 'black' },
    ],
    funnelNote: '68% of interviewees confirmed active pain — well past the 50% threshold to keep going.',
    ladderLabel: 'PROBLEM SEVERITY',
    priceLadderHeadline: '3.4 / 5',
    priceLadderSub: 'avg severity',
    priceLadder: [
      { label: 'Mild annoyance', percent: '12%', barPercent: 20 },
      { label: 'Notable friction', percent: '46%', barPercent: 70, emphasis: true, thresholdMarker: true },
      { label: 'Blocking', percent: '42%', barPercent: 65 },
    ],
    priceLadderNote: 'Most respondents rate this notable-to-blocking — enough urgency to justify a paid fix.',
    displacementLabel: 'SUBSTITUTE',
    displacementHeadline: '71%',
    displacementSub: 'named the same one',
    displacementNote: 'Spreadsheets and group chats are the default workaround — a clear, nameable substitute to displace in Validate.',
    displacementChainNote: 'Feeds directly into the Validate stage’s demand test.',
  },
  nextStep: {
    eyebrow: 'Discover complete',
    title: 'Move to Validate',
    description: 'Test whether the offer pulls people off the substitute you found.',
    estimatedTime: '—',
    ctaLabel: 'Go to Validate →',
  },
  evidence: [
    { id: 'discover-e1', label: 'Interviews', value: '22', sub: 'Completed' },
    { id: 'discover-e2', label: 'Outreach', value: '240', sub: 'Sent' },
    { id: 'discover-e3', label: 'Severity', value: '3.4/5', sub: 'Avg rating' },
    { id: 'discover-e4', label: 'Substitute match', value: '71%', sub: 'Named spreadsheets' },
    { id: 'discover-e5', label: 'Segment fit', value: '64%', sub: 'Target segment' },
  ],
  evidenceIntro: '18 pieces of evidence collected',
  notes: fishPlannerDiscoverNotes,
  knowns: [
    'Anglers struggle to find reliable trip info',
    'Spreadsheets and group chats are the default workaround',
    'Problem is rated notable-to-blocking by most',
    'Segment converges around weekend recreational anglers',
  ],
  unknowns: [],
  railNote: 'Discover closed 3 weeks ago. All problem-side assumptions now feed into Validate as knowns.',
};

const fishPlannerValidate: StageData = {
  slug: 'validate',
  state: 'active',
  title: 'Validate',
  subtitle: 'Test the riskiest assumptions before building.',
  confidencePercent: 56,
  gateSummaryText:
    '5.00 of 9 weighted points = 56% confidence. Demand is evidenced and displacement is real. Price is the only thing left, and it carries the heaviest weight in the gate.',
  gateSummaryFlag:
    'Nine weeks to gate against six weeks of runway. The board is being asked to fund a bridge to finish the pricing test, not to advance on incomplete evidence — the distinction is recorded in the gate decision.',
  gateCriteria: {
    intro: 'Discover named the substitute. This stage tests whether the offer pulls people off it.',
    metCount: 3,
    totalCount: 4,
    falsifiableMet: 7,
    falsifiableTotal: 9,
    measuredLabel: 'MEASURED — CAN FAIL',
    foundationLabel: 'FOUNDATION — CANNOT FAIL',
    measured: [
      {
        id: 'validate-m1',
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
        id: 'validate-m2',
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
    ],
    foundation: [
      {
        id: 'validate-f1',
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
        id: 'validate-f2',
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
    ],
  },
  demand: {
    panelTitle: 'Demand',
    panelSubtitle: 'Does anyone want it, will they pay, and are they leaving the substitute behind?',
    badgeLabel: 'PRICE UNRESOLVED',
    funnelLabel: 'DEMAND FUNNEL',
    funnelHeadline: '21.9%',
    funnelThreshold: 'threshold 15%',
    funnel: [
      { label: 'Visitors', value: '1,423', barPercent: 100, barColor: 'stone' },
      { label: 'Signups', value: '312', barPercent: 22, barColor: 'forest' },
      { label: 'Priced page views', value: '198', barPercent: 14, barColor: 'moss' },
      { label: 'Responded to price', value: '62', barPercent: 4, barColor: 'black' },
    ],
    funnelNote: 'Signup conversion cleared its threshold at n = 1,423. The price step is where the funnel stalls.',
    ladderLabel: 'PRICE LADDER',
    priceLadderHeadline: '62 / 100',
    priceLadderSub: 'responses',
    priceLadder: [
      { label: '$19 / month', percent: '14%', barPercent: 70 },
      { label: '$29 / month', percent: '8%', barPercent: 40, emphasis: true, thresholdMarker: true },
      { label: '$49 / month', percent: '3%', barPercent: 15 },
    ],
    priceLadderNote:
      'Provisional. Sitting exactly on the 8% threshold at $29, which is the worst possible place to stop early — resolve at n = 100 or not at all.',
    displacementLabel: 'DISPLACEMENT',
    displacementHeadline: '58%',
    displacementSub: 'of signups',
    displacementNote: 'came from spreadsheets — the substitute Discover identified. The offer is pulling people off the thing they already used.',
    displacementChainNote: 'Chains from the Discover substitute map',
  },
  nextStep: {
    eyebrow: 'Recommended Next Step',
    title: 'Run a Pricing Experiment',
    description: 'Test willingness to pay with a simple pricing page.',
    estimatedTime: '30 min',
    ctaLabel: 'Start',
  },
  evidence: [
    { id: 'validate-e1', label: 'Interviews', value: '12', sub: 'Completed' },
    { id: 'validate-e2', label: 'Surveys', value: '86', sub: 'Responses' },
    { id: 'validate-e3', label: 'Landing Page', value: '1,423', sub: 'Visitors' },
    { id: 'validate-e4', label: 'Signups', value: '312', sub: 'Conversions (21.9%)' },
    { id: 'validate-e5', label: 'Pricing Test', value: '$29', sub: 'Top price point' },
  ],
  evidenceIntro: '26 pieces of evidence collected',
  notes: fishPlannerValidateNotes,
  knowns: [
    'Anglers struggle to find reliable info',
    'Will pay for trip planning insights',
    'Mobile is the preferred platform',
    'Group trips are common',
  ],
  unknowns: ['Right pricing point', 'Retention after first trip', 'Demand in international markets'],
  railNote: 'Not measured until Launch. This studio is pre-product.',
};

const fishPlannerLaunch = emptyStageData('launch', 'Launch', 'Ship the MVP and get it in front of real customers.', 'validate');
const fishPlannerScale = emptyStageData('scale', 'Scale', 'Grow what works into a durable business.', 'launch');

const stagesByStudio: Record<string, Partial<Record<StageSlug, StageData>>> = {
  'fish-planner': {
    discover: fishPlannerDiscover,
    validate: fishPlannerValidate,
    launch: fishPlannerLaunch,
    scale: fishPlannerScale,
  },
};

export function getStageData(studioId: string, stageSlug: StageSlug): StageData | undefined {
  return stagesByStudio[studioId]?.[stageSlug];
}

export function getAllEvidence(studioId: string): { stageSlug: StageSlug; stageLabel: string; evidence: StageData['evidence'] }[] {
  const stages = stagesByStudio[studioId];
  if (!stages) return [];
  return STAGE_ORDER.filter((slug) => stages[slug] && stages[slug]!.evidence.length > 0).map((slug) => ({
    stageSlug: slug,
    stageLabel: STAGE_LABEL[slug],
    evidence: stages[slug]!.evidence,
  }));
}

export function getJourneyProgress(studioId: string): (ProgressStep & { slug: StageSlug })[] {
  const stages = stagesByStudio[studioId];
  if (!stages) return [];
  return STAGE_ORDER.map((slug) => {
    const stage = stages[slug];
    const state: ProgressStep['state'] = stage?.state === 'locked' ? 'upcoming' : (stage?.state ?? 'upcoming');
    return {
      slug,
      label: STAGE_LABEL[slug],
      state,
      barPercent: state === 'completed' ? 100 : state === 'active' ? (stage?.confidencePercent ?? 0) : 0,
    };
  });
}
