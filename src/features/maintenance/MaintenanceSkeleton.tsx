import {
  SkeletonStatCard,
  SkeletonTable,
  SkeletonCards,
  SkeletonSearchBar,
  SkeletonChart,
} from '../../components/ui/skeleton-patterns';
import { Skeleton } from '../../components/ui/skeleton';

/**
 * MaintenanceSkeleton Component
 *
 * Skeleton version of the Maintenance & Repair management page.
 * Shows maintenance logs, schedules, and costs.
 *
 * Features:
 * - Maintenance statistics (total logs, completed, pending, cost)
 * - Search and filters
 * - Desktop table with maintenance details
 * - Mobile card view
 * - Cost trend chart
 */
export function MaintenanceSkeleton() {
  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white dark:bg-[#0A0A0A]">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <SkeletonStatCard />
        <SkeletonStatCard />
        <SkeletonStatCard />
        <SkeletonStatCard />
      </div>

      {/* Maintenance Cost Trend */}
      <div className="mb-6">
        <SkeletonChart height={250} />
      </div>

      {/* Search, Filters, and Actions */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
        <SkeletonSearchBar withFilters={true} />
        <Skeleton className="h-10 w-full sm:w-40 rounded-lg" />
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block">
        <SkeletonTable rows={8} columns={8} />
      </div>

      {/* Mobile Cards */}
      <SkeletonCards count={8} />
    </div>
  );
}

export default MaintenanceSkeleton;
