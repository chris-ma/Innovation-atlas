import LibraryGrid from '../components/library/LibraryGrid';
import { libraryItemsByType } from '../data/mockLibrary';

export default function CaseStudiesPage() {
  return (
    <LibraryGrid
      title="Case Studies"
      subtitle="How other studios navigated the same stage-gate decisions."
      items={libraryItemsByType('case_study')}
    />
  );
}
