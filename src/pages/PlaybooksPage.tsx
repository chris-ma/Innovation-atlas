import LibraryGrid from '../components/library/LibraryGrid';
import { libraryItemsByType } from '../data/mockLibrary';

export default function PlaybooksPage() {
  return (
    <LibraryGrid
      title="Playbooks"
      subtitle="Step-by-step plans for the moments that repeat across studios."
      items={libraryItemsByType('playbook')}
    />
  );
}
