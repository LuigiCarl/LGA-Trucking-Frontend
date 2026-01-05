import {
  SkeletonStatCard,
  SkeletonTable,
  SkeletonCards,
  SkeletonSearchBar,
} from '../../components/ui/skeleton-patterns';
import { Skeleton } from '../../components/ui/skeleton';

/**
 * ContributionsSkeleton Component
 *
 * Skeleton version of the Contributions management page.
 * Shows government contribution tracking (SSS, PhilHealth, Pag-IBIG).
 *
 * Features:
 * - Contribution statistics per type
 * - Search and filters
 * - Tabbed interface for different contribution types
 * - Desktop table with employee contribution details
 * - Mobile card view
 */
export function ContributionsSkeleton() {
  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white dark:bg-[#0A0A0A]">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <SkeletonStatCard />
        <SkeletonStatCard />
        <SkeletonStatCard />
      </div>

      {/* Tabs for Contribution Types */}
      <div className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg mb-6">
        <div className="flex border-b border-gray-200 dark:border-gray-800 overflow-x-auto">
          {Array.from({ length: 3 }).map((_, i) => (
            <button
              key={i}
              disabled
              className={`px-6 py-3 text-sm font-medium transition-colors cursor-not-allowed ${
                i === 0
                  ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              <Skeleton className="h-4 w-20" />
            </button>
          ))}
        </div>
      </div>

      {/* Search, Filters, and Actions */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
        <SkeletonSearchBar withFilters={true} />
        <Skeleton className="h-10 w-full sm:w-40 rounded-lg" />
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block">
        <SkeletonTable rows={6} columns={7} />
      </div>

      {/* Mobile Cards */}
      <SkeletonCards count={6} />
    </div>
  );
}

export default ContributionsSkeleton;
