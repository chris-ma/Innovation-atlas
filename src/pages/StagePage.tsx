import { useParams } from 'react-router-dom';
import StudioHeader from '../components/stage/StudioHeader';
import JourneyStepper from '../components/stage/JourneyStepper';
import StageHeader from '../components/stage/StageHeader';
import GateCriteriaSection from '../components/stage/GateCriteriaSection';
import DemandPanel from '../components/stage/DemandPanel';
import GateSummary from '../components/stage/GateSummary';
import RecommendedNextStep from '../components/stage/RecommendedNextStep';
import RecommendedFrameworks from '../components/stage/RecommendedFrameworks';
import EvidenceAndNotes from '../components/stage/EvidenceAndNotes';
import WhereAmIRail from '../components/stage/WhereAmIRail';
import LockedStagePanel from '../components/stage/LockedStagePanel';
import { getJourneyProgress, getStageData, getStudio } from '../data/mockStudios';
import { libraryItemsForStage } from '../data/mockLibrary';
import type { StageSlug } from '../types/studio';

const VALID_STAGES: StageSlug[] = ['discover', 'validate', 'launch', 'scale'];

export default function StagePage() {
  const { studioId = '', stage = '' } = useParams();
  const studio = getStudio(studioId);
  const stageSlug = VALID_STAGES.includes(stage as StageSlug) ? (stage as StageSlug) : undefined;
  const stageData = stageSlug ? getStageData(studioId, stageSlug) : undefined;
  const progress = getJourneyProgress(studioId);

  if (!studio) {
    return (
      <div className="flex w-full flex-col gap-2 px-8 py-16 text-center">
        <p className="font-serif text-2xl text-charcoal">Studio not found</p>
        <p className="text-[12.5px] text-graphite">There's no studio at this address in the current data set.</p>
      </div>
    );
  }

  if (!stageSlug || !stageData) {
    return (
      <div className="w-full px-4 pt-3 sm:px-6 lg:px-8">
        <StudioHeader studio={studio} />
        <div className="pt-[27px]">
          <JourneyStepper studioId={studio.id} steps={progress} />
        </div>
        <div className="mt-[27px] flex flex-col gap-2 rounded-[10px] border border-stone bg-bone px-6 py-10 text-center">
          <p className="font-serif text-xl text-charcoal">No stage data yet</p>
          <p className="text-[12px] text-graphite">This studio doesn't have mock data wired up for this stage in the current build.</p>
        </div>
      </div>
    );
  }

  const isLocked = stageData.state === 'locked';
  const frameworkItems = libraryItemsForStage(stageSlug, 5);

  return (
    <div className="w-full px-4 pt-3 sm:px-6 lg:px-8">
      <StudioHeader studio={studio} />

      <div className="pt-[27px]">
        <JourneyStepper studioId={studio.id} steps={progress} />
      </div>

      <div className="mt-[27px] h-px w-full bg-stone" />

      <div className="mt-[27px] flex flex-col items-start gap-8 pb-10 lg:flex-row">
        <div className="flex min-w-0 w-full flex-1 flex-col gap-9">
          <StageHeader
            title={stageData.title}
            subtitle={stageData.subtitle}
            confidencePercent={stageData.confidencePercent}
            locked={isLocked}
          />

          {isLocked ? (
            <>
              <LockedStagePanel
                studioId={studio.id}
                stageTitle={stageData.title}
                prerequisiteStageSlug={stageData.lockedReasonStage ?? 'validate'}
                prerequisiteStageTitle={stageData.lockedReasonStage ? capitalize(stageData.lockedReasonStage) : 'Validate'}
              />
              <RecommendedFrameworks items={frameworkItems} />
            </>
          ) : (
            <>
              <GateCriteriaSection data={stageData.gateCriteria} />
              <DemandPanel data={stageData.demand} />
              <GateSummary summaryText={stageData.gateSummaryText} flagText={stageData.gateSummaryFlag} />
              <RecommendedNextStep
                data={stageData.nextStep}
                to={stageData.state === 'completed' ? `/studio/${studio.id}/validate` : undefined}
              />
              <RecommendedFrameworks items={frameworkItems} />
              <div className="h-px w-full bg-stone" />
              <EvidenceAndNotes evidence={stageData.evidence} evidenceIntro={stageData.evidenceIntro} notes={stageData.notes} />
            </>
          )}
        </div>

        <div className="hidden w-px self-stretch bg-stone lg:block" />

        <WhereAmIRail
          studioId={studio.id}
          stageTitle={stageData.title}
          stageTagline={stageData.subtitle}
          confidencePercent={stageData.confidencePercent}
          knowns={stageData.knowns}
          unknowns={stageData.unknowns}
          progressSteps={progress}
          railNote={stageData.railNote}
          locked={isLocked}
        />
      </div>
    </div>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
