import { createBrowserRouter } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import ProtectedRoute from './components/auth/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DeskPage from './pages/DeskPage';
import StudioRedirect from './pages/StudioRedirect';
import StagePage from './pages/StagePage';
import ProjectsPage from './pages/ProjectsPage';
import EvidencePage from './pages/EvidencePage';
import CompanionPage from './pages/CompanionPage';
import MethodsPage from './pages/MethodsPage';
import TemplatesPage from './pages/TemplatesPage';
import CaseStudiesPage from './pages/CaseStudiesPage';
import ArticlesPage from './pages/ArticlesPage';
import PlaybooksPage from './pages/PlaybooksPage';
import NotFoundPage from './pages/NotFoundPage';

// While no Appwrite project is configured (see src/lib/appwrite.ts), ProtectedRoute
// lets everything through unauthenticated so the app stays browsable on mock data.
export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/signup', element: <SignupPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/', element: <DeskPage /> },
          { path: '/studio/:studioId', element: <StudioRedirect /> },
          { path: '/studio/:studioId/:stage', element: <StagePage /> },
          { path: '/projects', element: <ProjectsPage /> },
          { path: '/evidence', element: <EvidencePage /> },
          { path: '/companion', element: <CompanionPage /> },
          { path: '/methods', element: <MethodsPage /> },
          { path: '/templates', element: <TemplatesPage /> },
          { path: '/case-studies', element: <CaseStudiesPage /> },
          { path: '/articles', element: <ArticlesPage /> },
          { path: '/playbooks', element: <PlaybooksPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);
