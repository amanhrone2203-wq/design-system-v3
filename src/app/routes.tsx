import { createBrowserRouter, Navigate } from 'react-router';
import { Layout } from './pages/Layout';
import { OverviewPage } from './pages/OverviewPage';
import { FoundationsPage } from './pages/FoundationsPage';
import { ComponentsPage } from './pages/ComponentsPage';
import { UXGuidelinesPage } from './pages/UXGuidelinesPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, element: <Navigate to="/overview" replace /> },
      { path: 'overview', Component: OverviewPage },
      { path: 'foundations', element: <Navigate to="/foundations/colors" replace /> },
      { path: 'foundations/:tab', Component: FoundationsPage },
      { path: 'components', element: <Navigate to="/components/buttons" replace /> },
      { path: 'components/:component', Component: ComponentsPage },
      { path: 'ux-guidelines', Component: UXGuidelinesPage },
    ],
  },
]);
