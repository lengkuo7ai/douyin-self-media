import { createBrowserRouter, Navigate } from 'react-router-dom'
import LoginPage from '../pages/LoginPage'
import { ProtectedRoute } from '../components/common/ProtectedRoute'
import AppLayout from '../components/layout/AppLayout'

// Pages (lazy-loaded in production)
import DashboardPage from '../pages/DashboardPage'
import IdeasPage from '../pages/IdeasPage'
import ScriptsPage from '../pages/ScriptsPage'
import VideosPage from '../pages/VideosPage'
import CalendarPage from '../pages/CalendarPage'
import AnalyticsPage from '../pages/AnalyticsPage'

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'content/ideas', element: <IdeasPage /> },
      { path: 'content/scripts', element: <ScriptsPage /> },
      { path: 'content/videos', element: <VideosPage /> },
      { path: 'calendar', element: <CalendarPage /> },
      { path: 'analytics', element: <AnalyticsPage /> },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />,
  },
])
