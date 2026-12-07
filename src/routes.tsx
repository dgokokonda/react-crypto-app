import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import AppContent from './components/layout/AppContent';
import PortfolioPage from './pages/Portfolio';
import AssetsPage from './pages/Assets';
import NotFoundPage from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <AppContent /> },
      { path: 'portfolio', element: <PortfolioPage /> },
      { path: 'assets', element: <AssetsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
