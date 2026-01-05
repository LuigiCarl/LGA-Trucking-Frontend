import { SkeletonStatCard, SkeletonChart } from '../../components/ui/skeleton-patterns';
import { Skeleton } from '../../components/ui/skeleton';

/**
 * FuelSkeleton Component
 *
 * Skeleton version of the Fuel Consumption tracking page.
 * Shows fuel consumption summaries with weekly/monthly/yearly views.
 *
 * Features:
 * - Fuel consumption statistics by period
 * - Weekly/Monthly/Yearly summary views
 * - Fuel consumption per truck
 * - Consumption trend charts
 * - Mobile responsive design
 */
export function FuelSkeleton() {
  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white dark:bg-[#0A0A0A]">
      {/* Period Selector */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <Skeleton className="h-7 w-56 mb-2" />
          <Skeleton className="h-4 w-72" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-10 w-24 rounded-lg" />
          <Skeleton className="h-10 w-24 rounded-lg" />
          <Skeleton className="h-10 w-24 rounded-lg" />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <SkeletonStatCard />
        <SkeletonStatCard />
        <SkeletonStatCard />
        <SkeletonStatCard />
      </div>

      {/* Fuel Consumption Trend Chart */}
      <div className="mb-6">
        <SkeletonChart height={300} />
      </div>

      {/* Fuel Consumption Per Truck Summary */}
      <div className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg mb-6">
        <div className="p-4 lg:p-6 border-b border-gray-200 dark:border-gray-800">
          <Skeleton className="h-6 w-72 mb-2" />
          <Skeleton className="h-4 w-full max-w-md" />
        </div>

        {/* Desktop View */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-[#0A0A0A] border-b border-gray-200 dark:border-gray-800">
              <tr>
                <th className="px-6 py-3 text-left">
                  <Skeleton className="h-4 w-24" />
                </th>
                <th className="px-6 py-3 text-left">
                  <Skeleton className="h-4 w-32" />
                </th>
                <th className="px-6 py-3 text-left">
                  <Skeleton className="h-4 w-28" />
                </th>
                <th className="px-6 py-3 text-left">
                  <Skeleton className="h-4 w-32" />
                </th>
                <th className="px-6 py-3 text-left">
                  <Skeleton className="h-4 w-28" />
                </th>
                <th className="px-6 py-3 text-left">
                  <Skeleton className="h-4 w-24" />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {Array.from({ length: 10 }).map((_, i) => (
                <tr key={i} className="hover:bg-gray-50 dark:hover:bg-[#0A0A0A] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Skeleton className="w-10 h-10 rounded-lg" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-3 w-32" />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Skeleton className="h-4 w-20" />
                  </td>
                  <td className="px-6 py-4">
                    <Skeleton className="h-4 w-24" />
                  </td>
                  <td className="px-6 py-4">
                    <Skeleton className="h-4 w-20" />
                  </td>
                  <td className="px-6 py-4">
                    <Skeleton className="h-4 w-24" />
                  </td>
                  <td className="px-6 py-4">
                    <Skeleton className="h-6 w-16 rounded-full" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile View */}
        <div className="lg:hidden p-4 space-y-3">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="bg-gray-50 dark:bg-[#0A0A0A] border border-gray-200 dark:border-gray-700 rounded-lg p-4"
            >
              <div className="flex items-center gap-3 mb-3">
                <Skeleton className="w-12 h-12 rounded-lg" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-24 mb-2" />
                  <Skeleton className="h-3 w-32" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <Skeleton className="h-3 w-24 mb-1" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <div>
                  <Skeleton className="h-3 w-20 mb-1" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Skeleton className="h-3 w-28 mb-1" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <div>
                  <Skeleton className="h-3 w-24 mb-1" />
                  <Skeleton className="h-6 w-16 rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FuelSkeleton;
