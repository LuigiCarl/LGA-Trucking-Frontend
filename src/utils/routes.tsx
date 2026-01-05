import { createBrowserRouter } from 'react-router';
import { AdminRoute } from '../components/AdminRoute';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { ErrorPageRouter } from '../components/errors';
import { Error404, Error403, Error500, Error502 } from '../components/errors';
import { LazyComponent } from '../components/RouteComponents';
import { lazy } from 'react';

// Import lazy components with preload capability
import {
  LazyRootLayout,
  LazySignIn,
  LazyLandingPage,
  LazyForgotPassword,
  LazyDashboard,
  LazyProfile,
  LazyAdmin,
  LazyFeedback,
} from '../lib/routePreloader';

// Trucking modules - lazy loaded
const LazyTrucks = lazy(() => import('../features/trucks'));
const LazyEmployees = lazy(() => import('../features/employees'));
const LazyTrips = lazy(() => import('../features/trips'));
const LazyFuel = lazy(() => import('../features/fuel'));
const LazyMaintenance = lazy(() => import('../features/maintenance'));
const LazyPayroll = lazy(() => import('../features/payroll'));
const LazyContributions = lazy(() => import('../features/contributions'));
const LazyCompliance = lazy(() => import('../features/compliance'));
const LazyExpenses = lazy(() => import('../features/expenses'));
const LazyReports = lazy(() => import('../features/reports'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LazyComponent Component={LazyLandingPage} />,
    errorElement: <ErrorPageRouter />,
  },
  {
    path: '/signin',
    element: <LazyComponent Component={LazySignIn} />,
    errorElement: <ErrorPageRouter />,
  },
  {
    path: '/forgot-password',
    element: <LazyComponent Component={LazyForgotPassword} />,
    errorElement: <ErrorPageRouter />,
  },
  {
    path: '/reset-password',
    element: <LazyComponent Component={LazyForgotPassword} />,
    errorElement: <ErrorPageRouter />,
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <LazyComponent Component={LazyRootLayout} />
      </ProtectedRoute>
    ),
    errorElement: <ErrorPageRouter />,
    children: [
      {
        index: true,
        element: <LazyComponent Component={LazyDashboard} />,
        errorElement: <ErrorPageRouter />,
      },
      {
        path: 'trucks',
        element: <LazyComponent Component={LazyTrucks} />,
        errorElement: <ErrorPageRouter />,
      },
      {
        path: 'employees',
        element: <LazyComponent Component={LazyEmployees} />,
        errorElement: <ErrorPageRouter />,
      },
      {
        path: 'trips',
        element: <LazyComponent Component={LazyTrips} />,
        errorElement: <ErrorPageRouter />,
      },
      {
        path: 'expenses',
        element: <LazyComponent Component={LazyExpenses} />,
        errorElement: <ErrorPageRouter />,
      },
      {
        path: 'fuel',
        element: <LazyComponent Component={LazyFuel} />,
        errorElement: <ErrorPageRouter />,
      },
      {
        path: 'maintenance',
        element: <LazyComponent Component={LazyMaintenance} />,
        errorElement: <ErrorPageRouter />,
      },
      {
        path: 'payroll',
        element: <LazyComponent Component={LazyPayroll} />,
        errorElement: <ErrorPageRouter />,
      },
      {
        path: 'contributions',
        element: <LazyComponent Component={LazyContributions} />,
        errorElement: <ErrorPageRouter />,
      },
      {
        path: 'compliance',
        element: <LazyComponent Component={LazyCompliance} />,
        errorElement: <ErrorPageRouter />,
      },
      {
        path: 'reports',
        element: <LazyComponent Component={LazyReports} />,
        errorElement: <ErrorPageRouter />,
      },
      {
        path: 'profile',
        element: <LazyComponent Component={LazyProfile} />,
        errorElement: <ErrorPageRouter />,
      },
      {
        path: 'feedback',
        element: <LazyComponent Component={LazyFeedback} />,
        errorElement: <ErrorPageRouter />,
      },
      {
        path: 'admin',
        element: (
          <AdminRoute>
            <LazyComponent Component={LazyAdmin} />
          </AdminRoute>
        ),
        errorElement: <ErrorPageRouter />,
      },
      { path: '*', element: <Error404 /> }, // Catch-all for invalid dashboard routes
    ],
  },
  // Direct routes for testing error pages
  {
    path: '/error/403',
    element: <Error403 />,
  },
  {
    path: '/error/404',
    element: <Error404 />,
  },
  {
    path: '/error/500',
    element: <Error500 />,
  },
  {
    path: '/error/502',
    element: <Error502 />,
  },
  {
    path: '*',
    element: <Error404 />,
    errorElement: <ErrorPageRouter />,
  },
]);

// Export preload functions for external use
export { preloadRoute, preloadAllMainRoutes } from '../lib/routePreloader';
