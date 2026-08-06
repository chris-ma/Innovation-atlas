import LibraryGrid from '../components/library/LibraryGrid';
import { libraryItemsByType } from '../data/mockLibrary';

export default function MethodsPage() {
  return (
    <LibraryGrid
      title="Methods"
      subtitle="Validated ways to test an assumption before you build."
      items={libraryItemsByType('method')}
    />
  );
}
