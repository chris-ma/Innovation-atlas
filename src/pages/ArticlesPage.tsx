import LibraryGrid from '../components/library/LibraryGrid';
import { libraryItemsByType } from '../data/mockLibrary';

export default function ArticlesPage() {
  return <LibraryGrid title="Articles" subtitle="Short reads on the methodology behind the gate." items={libraryItemsByType('article')} />;
}
