import { useState } from 'react';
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
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [companionOpen, setCompanionOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-parchment lg:relative">
      {(sidebarOpen || companionOpen) && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => {
            setSidebarOpen(false);
            setCompanionOpen(false);
          }}
        />
      )}

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar onOpenSidebar={() => setSidebarOpen(true)} onOpenCompanion={() => setCompanionOpen(true)} />

        <div className="flex min-w-0 flex-1">
          <main className="min-w-0 flex-1 px-4 pb-10 sm:px-6 lg:px-8">
            <StudioHeader />

            <div className="pt-[27px]">
              <JourneyStepper />
            </div>

            <div className="mt-[27px] h-px w-full bg-stone" />

            <div className="mt-[27px] flex flex-col items-start gap-8 lg:flex-row">
              <div className="flex min-w-0 w-full flex-1 flex-col gap-9">
                <StageHeader />
                <GateCriteriaSection />
                <DemandPanel />
                <GateSummary />
                <RecommendedNextStep />
                <RecommendedFrameworks />
                <div className="h-px w-full bg-stone" />
                <EvidenceAndNotes />
              </div>

              <div className="hidden w-px self-stretch bg-stone lg:block" />

              <WhereAmIRail />
            </div>
          </main>
        </div>
      </div>

      <CompanionPanel open={companionOpen} onClose={() => setCompanionOpen(false)} />
    </div>
  );
}
