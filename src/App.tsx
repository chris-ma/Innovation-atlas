import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import CompanionPanel from './components/layout/CompanionPanel';
import StudioHeader from './components/validate/StudioHeader';
import JourneyStepper from './components/validate/JourneyStepper';
import StageHeader from './components/validate/StageHeader';
import GateCriteriaSection from './components/validate/GateCriteriaSection';
import DemandPanel from './components/validate/DemandPanel';
import GateSummary from './components/validate/GateSummary';
import RecommendedNextStep from './components/validate/RecommendedNextStep';
import RecommendedFrameworks from './components/validate/RecommendedFrameworks';
import EvidenceAndNotes from './components/validate/EvidenceAndNotes';
import WhereAmIRail from './components/validate/WhereAmIRail';

export default function App() {
  return (
    <div className="flex min-h-screen w-full bg-parchment">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />

        <div className="flex min-w-0 flex-1">
          <main className="min-w-0 flex-1 px-8 pb-10">
            <StudioHeader />

            <div className="pt-[27px]">
              <JourneyStepper />
            </div>

            <div className="mt-[27px] h-px w-full bg-stone" />

            <div className="mt-[27px] flex items-start gap-8">
              <div className="flex min-w-0 flex-1 flex-col gap-9">
                <StageHeader />
                <GateCriteriaSection />
                <DemandPanel />
                <GateSummary />
                <RecommendedNextStep />
                <RecommendedFrameworks />
                <div className="h-px w-full bg-stone" />
                <EvidenceAndNotes />
              </div>

              <div className="w-px self-stretch bg-stone" />

              <WhereAmIRail />
            </div>
          </main>
        </div>
      </div>

      <CompanionPanel />
    </div>
  );
}
