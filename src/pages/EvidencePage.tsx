import StatTile from '../components/ui/StatTile';
import { getAllEvidence } from '../data/mockStudios';

export default function EvidencePage() {
  const groups = getAllEvidence('fish-planner');

  return (
    <div className="flex w-full flex-col gap-8 px-4 pt-6 pb-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1.5 pt-3">
        <p className="font-serif text-[28px] leading-[34px] text-charcoal sm:text-[32px]">Evidence</p>
        <p className="text-[12.5px] leading-[17px] text-graphite">Everything collected across every stage, in one place.</p>
      </div>
      {groups.map((group) => (
        <div key={group.stageSlug} className="flex flex-col gap-3.5">
          <p className="text-[13.5px] font-semibold text-charcoal">{group.stageLabel}</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {group.evidence.map((stat) => (
              <StatTile key={stat.id} label={stat.label} value={stat.value} sub={stat.sub} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
