import StudioCard from '../components/studio/StudioCard';
import { studios } from '../data/mockStudios';

export default function DeskPage() {
  return (
    <div className="flex w-full flex-col gap-8 px-4 pt-6 pb-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1.5 pt-3">
        <p className="font-serif text-[32px] leading-9 text-charcoal">Good to see you, Christopher.</p>
        <p className="text-[12.5px] leading-[17px] text-graphite">Here's what's moving across your studios.</p>
      </div>

      <div className="flex flex-col gap-3.5">
        <p className="text-[13.5px] font-semibold text-charcoal">Your Studios</p>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {studios.map((studio) => (
            <StudioCard key={studio.id} studio={studio} />
          ))}
        </div>
      </div>
    </div>
  );
}
