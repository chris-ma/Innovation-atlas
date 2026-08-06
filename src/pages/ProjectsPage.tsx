import StudioCard from '../components/studio/StudioCard';
import { studios } from '../data/mockStudios';

export default function ProjectsPage() {
  return (
    <div className="flex w-full flex-col gap-6 px-4 pt-6 pb-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1.5 pt-3">
        <p className="font-serif text-[28px] leading-[34px] text-charcoal sm:text-[32px]">Projects</p>
        <p className="text-[12.5px] leading-[17px] text-graphite">Every studio you're a part of, across every stage.</p>
      </div>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {studios.map((studio) => (
          <StudioCard key={studio.id} studio={studio} />
        ))}
      </div>
    </div>
  );
}
