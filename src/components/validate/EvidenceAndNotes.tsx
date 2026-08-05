import StatTile from '../ui/StatTile';
import { evidenceStats } from '../../data/fishPlanner';

export default function EvidenceAndNotes() {
  return (
    <div className="flex w-full flex-col items-stretch gap-6 lg:flex-row lg:items-start lg:gap-[22px]">
      <div className="flex min-w-0 flex-1 flex-col gap-3.5">
        <div className="flex flex-col gap-[3px]">
          <div className="flex items-center justify-between">
            <p className="text-[13.5px] font-semibold text-charcoal">Evidence Snapshot</p>
            <p className="text-[11px] font-medium whitespace-nowrap text-graphite">View all evidence →</p>
          </div>
          <p className="text-[11px] text-graphite">26 pieces of evidence collected</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {evidenceStats.map((stat) => (
            <StatTile key={stat.label} label={stat.label} value={stat.value} sub={stat.sub} />
          ))}
        </div>
      </div>

      <div className="hidden w-px self-stretch bg-stone lg:block" />
      <div className="h-px w-full bg-stone lg:hidden" />

      <div className="flex w-full flex-col gap-3 lg:w-[184px] lg:shrink-0">
        <p className="text-[13.5px] font-semibold text-charcoal">Notes</p>
        <div className="flex items-center justify-between rounded-[8px] border border-stone bg-white px-3 py-2.5 text-graphite">
          <span className="text-[11px]">Add a note...</span>
          <span className="text-[13px]">+</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <p className="text-[11px] leading-[15px] text-charcoal">
            Spoke with charter captains in QLD. They confirmed demand for planning tools.
          </p>
          <div className="flex items-center justify-between text-[10px] text-graphite">
            <p>Christopher · 2 days ago</p>
            <p>···</p>
          </div>
        </div>
      </div>
    </div>
  );
}
