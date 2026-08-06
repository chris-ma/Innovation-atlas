import { Link } from 'react-router-dom';
import { LockIcon } from '../../assets/icons';

type LockedStagePanelProps = {
  studioId: string;
  stageTitle: string;
  prerequisiteStageSlug: string;
  prerequisiteStageTitle: string;
};

export default function LockedStagePanel({ studioId, stageTitle, prerequisiteStageSlug, prerequisiteStageTitle }: LockedStagePanelProps) {
  return (
    <div className="flex w-full flex-col items-center gap-4 rounded-[10px] border border-stone bg-bone px-6 py-12 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-sand">
        <LockIcon className="size-5 text-graphite" />
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="font-serif text-[19px] leading-6 text-charcoal">{stageTitle} is locked</p>
        <p className="max-w-[420px] text-[12px] leading-[17px] text-graphite">
          Clear {prerequisiteStageTitle}'s gate criteria to unlock this stage. In the meantime, here are some frameworks worth getting
          familiar with.
        </p>
      </div>
      <Link
        to={`/studio/${studioId}/${prerequisiteStageSlug}`}
        className="rounded-[8px] bg-charcoal px-5 py-2.5 text-[12px] font-medium text-white hover:bg-charcoal/90"
      >
        Go to {prerequisiteStageTitle} →
      </Link>
    </div>
  );
}
