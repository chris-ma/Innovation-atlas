import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { AuthProvider } from './contexts/AuthContext';
import { CompanionProvider } from './contexts/CompanionContext';

export default function App() {
  return (
    <AuthProvider>
      <CompanionProvider>
        <RouterProvider router={router} />
      </CompanionProvider>
    </AuthProvider>
  );
}
