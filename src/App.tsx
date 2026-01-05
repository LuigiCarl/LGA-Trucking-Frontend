import { RouterProvider } from 'react-router';
import { router } from './utils/routes';
import { CombinedProviders } from './context/CombinedProviders';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <CombinedProviders>
        <RouterProvider router={router} />
      </CombinedProviders>
    </ErrorBoundary>
  );
}

export default App;
