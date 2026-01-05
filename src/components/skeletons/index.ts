/**
 * Skeleton Components Index
 *
 * Central export file for all skeleton components in the LGA Trucking System.
 * Import skeleton pages and patterns from this file for consistency.
 */

// Base skeleton components
export { Skeleton } from '../ui/skeleton';

// Reusable skeleton patterns
export {
  SkeletonTable,
  SkeletonCard,
  SkeletonCards,
  SkeletonStatCard,
  SkeletonChart,
  SkeletonPieChart,
  SkeletonForm,
  SkeletonModal,
  SkeletonSearchBar,
} from '../ui/skeleton-patterns';

// Page skeletons - re-export from their feature folders
export { DashboardSkeleton } from '../DashboardSkeleton';
export { default as TrucksSkeleton } from '../../features/trucks/TrucksSkeleton';
export { default as EmployeesSkeleton } from '../../features/employees/EmployeesSkeleton';
export { default as TripsSkeleton } from '../../features/trips/TripsSkeleton';
export { default as PayrollSkeleton } from '../../features/payroll/PayrollSkeleton';
export { default as ContributionsSkeleton } from '../../features/contributions/ContributionsSkeleton';
export { default as MaintenanceSkeleton } from '../../features/maintenance/MaintenanceSkeleton';
export { default as FuelSkeleton } from '../../features/fuel/FuelSkeleton';
export { default as ExpensesSkeleton } from '../../features/expenses/ExpensesSkeleton';
export { default as ComplianceSkeleton } from '../../features/compliance/ComplianceSkeleton';
export { default as ReportsSkeleton } from '../../features/reports/ReportsSkeleton';
export { default as TruckPerformanceSkeleton } from '../../features/reports/TruckPerformanceSkeleton';

/**
 * Usage Example:
 *
 * import {
 *   DashboardSkeleton,
 *   TrucksSkeleton,
 *   SkeletonTable
 * } from './components/skeletons';
 *
 * function App() {
 *   return <DashboardSkeleton />;
 * }
 */
