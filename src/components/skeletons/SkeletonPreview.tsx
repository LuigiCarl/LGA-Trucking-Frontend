import { useState } from 'react';
import {
  DashboardSkeleton,
  TrucksSkeleton,
  EmployeesSkeleton,
  TripsSkeleton,
  PayrollSkeleton,
  ContributionsSkeleton,
  MaintenanceSkeleton,
  FuelSkeleton,
  ExpensesSkeleton,
  ComplianceSkeleton,
  ReportsSkeleton,
  TruckPerformanceSkeleton,
} from '../skeletons';

/**
 * SkeletonPreview Component
 * 
 * Interactive preview of all skeleton pages.
 * Useful for:
 * - Reviewing all skeleton layouts
 * - Comparing with design mockups
 * - Testing responsive behavior
 * - Demonstrating to stakeholders
 */

const pages = [
  { id: 'dashboard', name: 'Dashboard', component: DashboardSkeleton },
  { id: 'trucks', name: 'Trucks', component: TrucksSkeleton },
  { id: 'employees', name: 'Employees', component: EmployeesSkeleton },
  { id: 'trips', name: 'Trips Summary', component: TripsSkeleton },
  { id: 'fuel', name: 'Fuel Consumption', component: FuelSkeleton },
  { id: 'performance', name: 'Truck Performance', component: TruckPerformanceSkeleton },
  { id: 'payroll', name: 'Payroll', component: PayrollSkeleton },
  { id: 'contributions', name: 'Contributions', component: ContributionsSkeleton },
  { id: 'maintenance', name: 'Maintenance', component: MaintenanceSkeleton },
      {/* Header */}
      <div className="bg-white dark:bg-[#18181B] border-b border-gray-200 dark:border-gray-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                LGA Trucking - Skeleton Frontend Preview
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Interactive preview of all skeleton pages
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full font-medium">
                {pages.length} Pages
              </span>
              <span className="text-xs px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full font-medium">
                Fully Responsive
              </span>
            </div>
          </div>

          {/* Page Selector */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {pages.map((page) => (
              <button
                key={page.id}
                onClick={() => setSelectedPage(page.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedPage === page.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {page.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto">
        <SelectedComponent />
      </div>

      {/* Footer Info */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-[#18181B] border-t border-gray-200 dark:border-gray-800 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
          <div>
            <span className="font-medium text-gray-900 dark:text-white">Current Page:</span>{' '}
            {pages.find((p) => p.id === selectedPage)?.name}
          </div>
          <div className="flex items-center gap-4">
            <span>💡 All components are fully responsive</span>
            <span>🎨 Dark mode supported</span>
            <span>⚡ Zero API dependencies</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkeletonPreview;
