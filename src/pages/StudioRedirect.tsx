import { Navigate, useParams } from 'react-router-dom';
import { getStudio } from '../data/mockStudios';

export default function StudioRedirect() {
  const { studioId = '' } = useParams();
  const studio = getStudio(studioId);

  if (!studio) {
    return (
      <div className="flex w-full flex-col gap-2 px-8 py-16 text-center">
        <p className="font-serif text-2xl text-charcoal">Studio not found</p>
        <p className="text-[12.5px] text-graphite">There's no studio at this address in the current data set.</p>
      </div>
    );
  }

  return <Navigate to={`/studio/${studio.id}/${studio.currentStage}`} replace />;
}
