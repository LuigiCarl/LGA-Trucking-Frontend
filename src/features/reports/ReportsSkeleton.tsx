import {
  SkeletonStatCard,
  SkeletonChart,
  SkeletonPieChart,
} from '../../components/ui/skeleton-patterns';
import { Skeleton } from '../../components/ui/skeleton';

/**
 * ReportsSkeleton Component
 *
 * Skeleton version of the Reports & Analytics page.
 * Shows comprehensive reporting structure with charts and data tables.
 *
 * Features:
 * - Report statistics and KPIs
 * - Multiple chart types (bar, line, pie)
 * - Date range selector
 * - Export functionality placeholder
 * - Desktop and mobile responsive layouts
 */
export function ReportsSkeleton() {
  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white dark:bg-[#0A0A0A]">
      {/* Header with Date Range and Export */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <Skeleton className="h-7 w-48 mb-2" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <Skeleton className="h-10 flex-1 sm:w-40 rounded-lg" />
          <Skeleton className="h-10 w-32 rounded-lg" />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <SkeletonStatCard />
        <SkeletonStatCard />
        <SkeletonStatCard />
        <SkeletonStatCard />
      </div>

      {/* Charts Section */}
      <div className="space-y-6">
        {/* Revenue vs Expenses Chart */}
        <SkeletonChart height={350} />

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Expense Breakdown Pie Chart */}
          <SkeletonPieChart />

          {/* Monthly Trend Chart */}
          <SkeletonChart height={300} />
        </div>

        {/* Truck Performance Chart */}
        <SkeletonChart height={300} />

        {/* Detailed Data Table */}
        <div className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg">
          <div className="p-4 lg:p-6 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-9 w-32 rounded-lg" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-[#0A0A0A] border-b border-gray-200 dark:border-gray-800">
                <tr>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <th key={i} className="px-6 py-3 text-left">
                      <Skeleton className="h-4 w-20" />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {Array.from({ length: 8 }).map((_, i) => (
                  <tr
                    key={i}
                    className="hover:bg-gray-50 dark:hover:bg-[#0A0A0A] transition-colors"
                  >
                    {Array.from({ length: 6 }).map((_, j) => (
                      <td key={j} className="px-6 py-4 whitespace-nowrap">
                        <Skeleton className="h-4 w-full" />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReportsSkeleton;
