import { Skeleton } from './skeleton';
import { cn } from './utils';

interface SkeletonTableProps {
  rows?: number;
  columns?: number;
  className?: string;
}

export function SkeletonTable({ rows = 5, columns = 6, className }: SkeletonTableProps) {
  return (
    <div
      className={cn(
        'bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden',
        className
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-[#0A0A0A] border-b border-gray-200 dark:border-gray-800">
            <tr>
              {Array.from({ length: columns }).map((_, i) => (
                <th key={i} className="px-6 py-3 text-left">
                  <Skeleton className="h-4 w-20" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {Array.from({ length: rows }).map((_, rowIndex) => (
              <tr
                key={rowIndex}
                className="hover:bg-gray-50 dark:hover:bg-[#0A0A0A] transition-colors"
              >
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <td key={colIndex} className="px-6 py-4 whitespace-nowrap">
                    <Skeleton className="h-4 w-full" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

interface SkeletonCardProps {
  count?: number;
  className?: string;
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg p-4',
        className
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3 flex-1">
          <Skeleton className="w-10 h-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="space-y-1">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-4 w-full" />
        </div>
        <div className="space-y-1">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-4 w-full" />
        </div>
      </div>
      <div className="flex gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
        <Skeleton className="h-9 flex-1" />
        <Skeleton className="h-9 flex-1" />
      </div>
    </div>
  );
}

export function SkeletonCards({ count = 3, className }: SkeletonCardProps) {
  return (
    <div className={cn('lg:hidden space-y-3', className)}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

interface SkeletonStatCardProps {
  className?: string;
}

export function SkeletonStatCard({ className }: SkeletonStatCardProps) {
  return (
    <div
      className={cn(
        'bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg p-4 lg:p-6',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-8 w-32" />
        </div>
        <Skeleton className="w-12 h-12 rounded-lg" />
      </div>
    </div>
  );
}

interface SkeletonChartProps {
  height?: number;
  className?: string;
}

export function SkeletonChart({ height = 300, className }: SkeletonChartProps) {
  return (
    <div
      className={cn(
        'bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg p-4 lg:p-6',
        className
      )}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-8 w-24" />
        </div>
        <div className="flex items-end justify-between gap-2" style={{ height: `${height}px` }}>
          {Array.from({ length: 7 }).map((_, i) => (
            <Skeleton
              key={i}
              className="flex-1"
              style={{ height: `${Math.random() * 60 + 40}%` }}
            />
          ))}
        </div>
        <div className="flex justify-between">
          {Array.from({ length: 7 }).map((_, i) => (
            <Skeleton key={i} className="h-3 w-8" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SkeletonPieChart({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg p-4 lg:p-6',
        className
      )}
    >
      <div className="space-y-4">
        <Skeleton className="h-5 w-32" />
        <div className="flex items-center justify-center">
          <Skeleton className="w-48 h-48 rounded-full" />
        </div>
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Skeleton className="w-3 h-3 rounded-full" />
                <Skeleton className="h-3 w-20" />
              </div>
              <Skeleton className="h-3 w-12" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface SkeletonFormProps {
  fields?: number;
  className?: string;
}

export function SkeletonForm({ fields = 4, className }: SkeletonFormProps) {
  return (
    <div className={cn('space-y-4', className)}>
      {Array.from({ length: fields }).map((_, i) => (
        <div key={i} className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-full rounded-lg" />
        </div>
      ))}
      <div className="flex gap-3 pt-4">
        <Skeleton className="h-10 w-24 rounded-lg" />
        <Skeleton className="h-10 w-24 rounded-lg" />
      </div>
    </div>
  );
}

export function SkeletonModal({ className }: { className?: string }) {
  return (
    <div className={cn('bg-white dark:bg-[#18181B] rounded-lg p-6 max-w-md w-full', className)}>
      <div className="space-y-4">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-full" />
        <SkeletonForm fields={3} />
      </div>
    </div>
  );
}

interface SkeletonSearchBarProps {
  withFilters?: boolean;
  className?: string;
}

export function SkeletonSearchBar({ withFilters = true, className }: SkeletonSearchBarProps) {
  return (
    <div className={cn('flex flex-col sm:flex-row items-start sm:items-center gap-3', className)}>
      <Skeleton className="h-10 w-full sm:w-64 rounded-lg" />
      {withFilters && (
        <>
          <Skeleton className="h-10 w-32 rounded-lg" />
          <Skeleton className="h-10 w-32 rounded-lg" />
        </>
      )}
    </div>
  );
}
