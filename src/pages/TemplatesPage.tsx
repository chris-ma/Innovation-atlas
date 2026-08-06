import LibraryGrid from '../components/library/LibraryGrid';
import { libraryItemsByType } from '../data/mockLibrary';

export default function TemplatesPage() {
  return (
    <LibraryGrid title="Templates" subtitle="Reusable starting points so you're not building from a blank page." items={libraryItemsByType('template')} />
  );
}
