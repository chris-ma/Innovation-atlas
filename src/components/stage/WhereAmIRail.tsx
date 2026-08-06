import { Link } from 'react-router-dom';
import { CompassIcon } from '../../assets/icons';
import type { ProgressStep, StageSlug } from '../../types/studio';

type WhereAmIRailProps = {
  studioId: string;
  stageTitle: string;
  stageTagline: string;
  confidencePercent: number;
  knowns: string[];
  unknowns: string[];
  progressSteps: (ProgressStep & { slug: StageSlug })[];
  railNote: string;
  locked?: boolean;
};

export default function WhereAmIRail({
  studioId,
  stageTitle,
  stageTagline,
  confidencePercent,
  knowns,
  unknowns,
  progressSteps,
  railNote,
  locked = false,
}: WhereAmIRailProps) {
  const completedCount = progressSteps.filter((s) => s.state === 'completed').length;

  return (
    <div className="flex w-full flex-col gap-4 lg:w-[200px] lg:shrink-0">
      <div className="flex items-center gap-1.5">
        <CompassIcon className="size-3.5 text-charcoal" />
        <p className="text-[13px] font-semibold text-charcoal">Where am I?</p>
      </div>

      <div className="flex flex-col gap-[3px]">
        <p className="text-[10.5px] text-graphite">Current Stage</p>
        <p className="text-base font-medium text-charcoal">{stageTitle}</p>
        <p className="text-[10.5px] text-graphite">{stageTagline}</p>
      </div>
      <div className="h-px w-full bg-stone" />

      {!locked && (
        <>
          <div className="flex flex-col gap-1.5">
            <p className="text-[10.5px] text-graphite">Stage Confidence</p>
            <div className="flex items-center gap-2.5">
              <p className="font-serif text-[21px] leading-[25px] text-charcoal">{confidencePercent}%</p>
              <p className="text-[9.5px] text-graphite">computed · {knowns.length} criteria</p>
            </div>
            <div className="h-[5px] w-full overflow-hidden rounded-full bg-stone">
              <div className="h-[5px] rounded-full bg-forest" style={{ width: `${confidencePercent}%` }} />
            </div>
          </div>
          <div className="h-px w-full bg-stone" />
        </>
      )}

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5">
          <p className="text-xs font-semibold text-charcoal">Knowns</p>
          <span className="rounded-full bg-stone px-1.5 py-0.5 text-[9.5px] font-medium text-graphite">{knowns.length}</span>
        </div>
        {knowns.length === 0 ? (
          <p className="text-[10.5px] leading-[15px] text-graphite italic">Nothing recorded yet — this stage hasn't started.</p>
        ) : (
          knowns.map((item) => (
            <div key={item} className="flex items-start gap-2">
              <span className="mt-0.5 flex size-[11px] shrink-0 items-center justify-center rounded-full bg-forest text-[7px] text-white">
                ✓
              </span>
              <p className="text-[10.5px] leading-[15px] text-charcoal">{item}</p>
            </div>
          ))
        )}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5">
          <p className="text-xs font-semibold text-charcoal">Unknowns</p>
          <span className="rounded-full bg-stone px-1.5 py-0.5 text-[9.5px] font-medium text-graphite">{unknowns.length}</span>
        </div>
        {unknowns.length === 0 ? (
          <p className="text-[10.5px] leading-[15px] text-graphite italic">Nothing recorded yet — this stage hasn't started.</p>
        ) : (
          unknowns.map((item) => (
            <div key={item} className="flex items-start gap-2">
              <span className="mt-0.5 size-[11px] shrink-0 rounded-full border border-stone" />
              <p className="text-[10.5px] leading-[15px] text-charcoal">{item}</p>
            </div>
          ))
        )}
      </div>
      <div className="h-px w-full bg-stone" />

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-charcoal">Progress</p>
          <p className="text-[10.5px] text-graphite">
            {completedCount} / {progressSteps.length}
          </p>
        </div>
        {progressSteps.map((step) => (
          <Link key={step.label} to={`/studio/${studioId}/${step.slug}`} className="flex items-center gap-2">
            {step.state === 'completed' ? (
              <span className="flex size-[11px] shrink-0 items-center justify-center rounded-full bg-forest text-[6.5px] text-white">
                ✓
              </span>
            ) : (
              <span className="size-[11px] shrink-0 rounded-full border border-stone" />
            )}
            <p className={`flex-1 text-[10.5px] text-charcoal ${step.state === 'active' ? 'font-medium' : ''}`}>{step.label}</p>
            <div className="h-[3px] w-[30px] overflow-hidden rounded-full bg-stone">
              <div
                className={`h-[3px] rounded-full ${step.state === 'completed' ? 'bg-forest' : step.state === 'active' ? 'bg-charcoal' : ''}`}
                style={{ width: `${step.barPercent}%` }}
              />
            </div>
          </Link>
        ))}
        <div className="flex items-start gap-2 rounded-[7px] bg-stone px-2.5 py-2">
          <p className="text-[8px] font-semibold tracking-[0.7px] whitespace-nowrap text-graphite">NOTE</p>
          <p className="flex-1 text-[9.5px] leading-[13px] text-charcoal">{railNote}</p>
        </div>
      </div>
    </div>
  );
}
