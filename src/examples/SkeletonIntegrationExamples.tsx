/**
 * Skeleton Integration Examples
 *
 * Practical examples showing how to integrate skeleton components
 * with real data fetching and state management.
 */

import { useState, useEffect, Suspense } from 'react';
import { useQuery } from '@tanstack/react-query';

// Import skeleton components
import { DashboardSkeleton } from './components/DashboardSkeleton';
import TrucksSkeleton from './features/trucks/TrucksSkeleton';
import PayrollSkeleton from './features/payroll/PayrollSkeleton';

// ============================================
// Example 1: Simple Loading State
// ============================================

function Example1_SimpleLoading() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => setIsLoading(false), 2000);
  }, []);

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  return <div>Dashboard Content</div>;
}

// ============================================
// Example 2: React Query Integration
// ============================================

// Mock API function
async function fetchTrucks() {
  const response = await fetch('/api/trucks');
  return response.json();
}

function Example2_ReactQuery() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['trucks'],
    queryFn: fetchTrucks,
  });

  if (isLoading) {
    return <TrucksSkeleton />;
  }

  if (isError) {
    return <div>Error loading trucks</div>;
  }

  return <div>Trucks: {JSON.stringify(data)}</div>;
}

// ============================================
// Example 3: Refetching with Overlay
// ============================================

function Example3_RefetchingOverlay() {
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['payroll'],
    queryFn: async () => {
      const response = await fetch('/api/payroll');
      return response.json();
    },
  });

  // Show skeleton on initial load
  if (isLoading) {
    return <PayrollSkeleton />;
  }

  return (
    <div className="relative">
      {/* Show overlay when refetching */}
      {isFetching && (
        <div className="absolute inset-0 bg-white/50 dark:bg-black/50 z-10 flex items-center justify-center">
          <div className="text-sm text-gray-600 dark:text-gray-400">Updating...</div>
        </div>
      )}
      <div>Payroll Data: {JSON.stringify(data)}</div>
    </div>
  );
}

// ============================================
// Example 4: React Suspense Integration
// ============================================

// Component that uses React.lazy
const LazyTrucksPage = React.lazy(() => import('./features/trucks'));

function Example4_Suspense() {
  return (
    <Suspense fallback={<TrucksSkeleton />}>
      <LazyTrucksPage />
    </Suspense>
  );
}

// ============================================
// Example 5: Custom Hook Pattern
// ============================================

function useTrucksData() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['trucks'],
    queryFn: fetchTrucks,
  });

  return {
    trucks: data?.trucks || [],
    isLoading,
    error,
  };
}

function Example5_CustomHook() {
  const { trucks, isLoading, error } = useTrucksData();

  if (isLoading) return <TrucksSkeleton />;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      {trucks.map((truck) => (
        <div key={truck.id}>{truck.plate}</div>
      ))}
    </div>
  );
}

// ============================================
// Example 6: Progressive Enhancement
// ============================================

function Example6_ProgressiveEnhancement() {
  const [phase, setPhase] = useState<'skeleton' | 'loading' | 'ready'>('skeleton');

  useEffect(() => {
    // Phase 1: Show skeleton
    setTimeout(() => setPhase('loading'), 500);

    // Phase 2: Fetch data
    setTimeout(() => setPhase('ready'), 2000);
  }, []);

  if (phase === 'skeleton') {
    return <DashboardSkeleton />;
  }

  if (phase === 'loading') {
    return (
      <div className="relative">
        <DashboardSkeleton />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg">Loading data...</div>
        </div>
      </div>
    );
  }

  return <div>Dashboard Ready</div>;
}

// ============================================
// Example 7: Multiple Skeleton Pages Router
// ============================================

import { Routes, Route } from 'react-router-dom';

function Example7_RouterIntegration() {
  return (
    <Routes>
      <Route path="/dashboard" element={<DashboardWithSkeleton />} />
      <Route path="/trucks" element={<TrucksWithSkeleton />} />
      <Route path="/payroll" element={<PayrollWithSkeleton />} />
    </Routes>
  );
}

function DashboardWithSkeleton() {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: fetchDashboardData,
  });

  return isLoading ? <DashboardSkeleton /> : <DashboardPage data={data} />;
}

function TrucksWithSkeleton() {
  const { data, isLoading } = useQuery({
    queryKey: ['trucks'],
    queryFn: fetchTrucks,
  });

  return isLoading ? <TrucksSkeleton /> : <TrucksPage data={data} />;
}

function PayrollWithSkeleton() {
  const { data, isLoading } = useQuery({
    queryKey: ['payroll'],
    queryFn: fetchPayroll,
  });

  return isLoading ? <PayrollSkeleton /> : <PayrollPage data={data} />;
}

// ============================================
// Example 8: Skeleton with Error Boundary
// ============================================

import { ErrorBoundary } from 'react-error-boundary';

function Example8_ErrorBoundary() {
  return (
    <ErrorBoundary
      fallback={<div>Something went wrong</div>}
      onError={(error) => console.error(error)}
    >
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardPage />
      </Suspense>
    </ErrorBoundary>
  );
}

// ============================================
// Example 9: Skeleton with Timeout
// ============================================

function Example9_SkeletonTimeout() {
  const [showSkeleton, setShowSkeleton] = useState(true);
  const { data, isLoading } = useQuery({
    queryKey: ['trucks'],
    queryFn: fetchTrucks,
  });

  useEffect(() => {
    // Force show skeleton for minimum 500ms for better UX
    const timer = setTimeout(() => setShowSkeleton(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const shouldShowSkeleton = isLoading || showSkeleton;

  return shouldShowSkeleton ? <TrucksSkeleton /> : <TrucksPage data={data} />;
}

// ============================================
// Example 10: Partial Loading States
// ============================================

function Example10_PartialLoading() {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['stats'],
    queryFn: fetchStats,
  });

  const { data: trucks, isLoading: trucksLoading } = useQuery({
    queryKey: ['trucks'],
    queryFn: fetchTrucks,
  });

  return (
    <div>
      {/* Show skeleton for stats section */}
      {statsLoading ? (
        <div className="grid grid-cols-4 gap-4 mb-6">
          <SkeletonStatCard />
          <SkeletonStatCard />
          <SkeletonStatCard />
          <SkeletonStatCard />
        </div>
      ) : (
        <StatsSection data={stats} />
      )}

      {/* Show skeleton for trucks table */}
      {trucksLoading ? <SkeletonTable rows={10} columns={6} /> : <TrucksTable data={trucks} />}
    </div>
  );
}

// ============================================
// Export examples for reference
// ============================================

export {
  Example1_SimpleLoading,
  Example2_ReactQuery,
  Example3_RefetchingOverlay,
  Example4_Suspense,
  Example5_CustomHook,
  Example6_ProgressiveEnhancement,
  Example7_RouterIntegration,
  Example8_ErrorBoundary,
  Example9_SkeletonTimeout,
  Example10_PartialLoading,
};

// ============================================
// Usage Notes:
// ============================================

/*
Choose the right pattern based on your needs:

1. Simple Loading: For basic loading states
2. React Query: For API data fetching
3. Refetching Overlay: When you want to show data while updating
4. Suspense: For lazy-loaded components
5. Custom Hook: For reusable data fetching logic
6. Progressive Enhancement: For staged loading
7. Router Integration: For multi-page apps
8. Error Boundary: For error handling
9. Skeleton Timeout: For minimum skeleton duration
10. Partial Loading: For independent sections

Best Practices:
- Always show skeleton on initial load
- Consider minimum skeleton duration (300-500ms)
- Use overlay for refetching (don't replace content)
- Handle error states gracefully
- Test loading states on slow networks
- Match skeleton to actual content layout
*/
