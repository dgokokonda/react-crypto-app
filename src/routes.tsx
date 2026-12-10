import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import AppContent from './components/layout/AppContent';
import PortfolioPage from './pages/Portfolio';
import AssetsPage from './pages/Assets';
import NotFoundPage from './pages/NotFound';
import RouterErrorFallback from './components/common/RouterErrorFallback';

const routerErrorElement = <RouterErrorFallback />;

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: routerErrorElement,
    children: [
      { index: true, element: <AppContent />, errorElement: routerErrorElement },
      { path: 'portfolio', element: <PortfolioPage />, errorElement: routerErrorElement },
      { path: 'assets', element: <AssetsPage />, errorElement: routerErrorElement },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
