import {
  SkeletonStatCard,
  SkeletonTable,
  SkeletonCards,
  SkeletonSearchBar,
  SkeletonChart,
} from '../../components/ui/skeleton-patterns';
import { Skeleton } from '../../components/ui/skeleton';

/**
 * ExpensesSkeleton Component
 *
 * Skeleton version of the Monthly Expenses management page.
 * Shows general expense tracking and categorization.
 *
 * Features:
 * - Expense statistics (total, by category)
 * - Search and category filters
 * - Desktop table with expense details
 * - Mobile card view
 * - Category breakdown chart
 */
export function ExpensesSkeleton() {
  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white dark:bg-[#0A0A0A]">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <SkeletonStatCard />
        <SkeletonStatCard />
        <SkeletonStatCard />
        <SkeletonStatCard />
      </div>

      {/* Expense Breakdown Chart */}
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
        <SkeletonTable rows={10} columns={7} />
      </div>

      {/* Mobile Cards */}
      <SkeletonCards count={10} />
    </div>
  );
}

export default ExpensesSkeleton;
