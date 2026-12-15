import { ErrorBoundary } from './ErrorBoundary';
import { EditorPage } from '../views/Editor';

export function EditorIsland() {
  return (
    <ErrorBoundary>
      <EditorPage />
    </ErrorBoundary>
  );
}
