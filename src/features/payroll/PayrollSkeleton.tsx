import {
  SkeletonStatCard,
  SkeletonTable,
  SkeletonCards,
  SkeletonSearchBar,
} from '../../components/ui/skeleton-patterns';
import { Skeleton } from '../../components/ui/skeleton';

/**
 * PayrollSkeleton Component
 *
 * Skeleton version of the Payroll management page.
 * Shows employee payment tracking and approval structure.
 *
 * Features:
 * - Payroll statistics (total, pending, paid, amount)
 * - Search and status filters
 * - Desktop table with employee payment details
 * - Mobile card view
 * - Approve/Mark Paid action buttons (disabled)
 */
export function PayrollSkeleton() {
  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white dark:bg-[#0A0A0A]">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <SkeletonStatCard />
        <SkeletonStatCard />
        <SkeletonStatCard />
        <SkeletonStatCard />
      </div>

      {/* Search, Filters, and Actions */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
        <SkeletonSearchBar withFilters={true} />
        <Skeleton className="h-10 w-full sm:w-40 rounded-lg" />
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block">
        <SkeletonTable rows={7} columns={8} />
      </div>

      {/* Mobile Cards */}
      <SkeletonCards count={7} />
    </div>
  );
}

export default PayrollSkeleton;
