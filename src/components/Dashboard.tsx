import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Plus,
  Truck,
  Fuel,
  Wrench,
  AlertTriangle,
  DollarSign,
  FileText,
  CheckCircle,
  Clock,
} from 'lucide-react';
import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { useCurrency } from '../context/CurrencyContext';
import { useMonth } from '../context/MonthContext';
import { useDashboardStats, useBudgets, useRecentTransactions } from '../lib/hooks';
import { Budget, Transaction } from '../lib/api';
import { DashboardSkeleton } from './ui/ContentLoader';
import { StaggerContainer, StaggerItem } from './ui/motion';
import { ProcessingOverlay, ProcessingContent } from './ui/ProcessingOverlay';
import { StatCard } from './ui/stat-card';
import { useAuth } from '../context/AuthContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
} from 'recharts';

export function Dashboard() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const { formatCurrency } = useCurrency();
  const { isAdmin } = useAuth();

  // Get month from shared context
  const { year, month } = useMonth();

  // React Query hooks with month filter - data updates instantly on invalidation
  const {
    data: statsData,
    isLoading: statsLoading,
    isFetching: statsFetching,
  } = useDashboardStats({ year, month });
  const { data: budgetsData, isLoading: budgetsLoading } = useBudgets({ year, month });
  const { data: transactionsData, isLoading: transactionsLoading } = useRecentTransactions(
    4,
    year,
    month
  );

  // Extract data with fallbacks
  const dashboardData = useMemo(
    () => ({
      total_balance: statsData?.total_balance || 0,
      total_income: statsData?.total_income || 0,
      total_expenses: statsData?.total_expenses || 0,
      category_spending: statsData?.category_spending || [],
    }),
    [statsData]
  );

  const budgets: Budget[] = useMemo(() => {
    return Array.isArray(budgetsData)
      ? budgetsData
      : (budgetsData as unknown as { data?: Budget[] })?.data || [];
  }, [budgetsData]);

  const recentTransactions: Transaction[] = useMemo(() => {
    return Array.isArray(transactionsData)
      ? transactionsData.slice(0, 4)
      : (
          (transactionsData as unknown as { transactions?: Transaction[] })?.transactions || []
        ).slice(0, 4);
  }, [transactionsData]);

  const isLoading = statsLoading || budgetsLoading || transactionsLoading;

  // Mock LGA Trucking data for operational overview
  const truckingData = {
    totalTrucks: 12,
    activeTrucks: 9,
    maintenanceTrucks: 2,
    inactiveTrucks: 1,
    monthlyFuelExpenses: 245000,
    monthlyMaintenanceExpenses: 68500,
    weeklyPayrollPending: 42000,
    pendingContributions: 18750,
    expiringRegistrations: [
      { id: 1, plate: 'ABC-1234', type: 'Registration', expiresIn: 15, daysLeft: 15 },
      { id: 2, plate: 'XYZ-5678', type: 'Insurance', expiresIn: 8, daysLeft: 8 },
    ],
    pendingPayrollApprovals: 3,
    monthlyExpenseBreakdown: [
      { name: 'Fuel', value: 245000, color: '#3B82F6' },
      { name: 'Maintenance', value: 68500, color: '#F59E0B' },
      { name: 'Payroll', value: 185000, color: '#10B981' },
      { name: 'Contributions', value: 32000, color: '#8B5CF6' },
      { name: 'Registration', value: 15000, color: '#EF4444' },
    ],
    fuelEfficiencyTrend: [
      { month: 'Aug', efficiency: 7.8, target: 8.0 },
      { month: 'Sep', efficiency: 8.1, target: 8.0 },
      { month: 'Oct', efficiency: 7.9, target: 8.0 },
      { month: 'Nov', efficiency: 8.3, target: 8.0 },
      { month: 'Dec', efficiency: 8.2, target: 8.0 },
      { month: 'Jan', efficiency: 8.4, target: 8.0 },
    ],
  };

  const totalExpenses = truckingData.monthlyExpenseBreakdown.reduce(
    (sum, item) => sum + item.value,
    0
  );

  // Show skeleton while loading (only on first load - React Query caches after)
  if (isLoading && !statsData) {
    return (
      <div className="flex-1 overflow-y-auto">
        <DashboardSkeleton />
      </div>
    );
  }

  return (
    <>
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Loading overlay when fetching data */}
        <ProcessingOverlay isProcessing={statsFetching} />
        <ProcessingContent
          isProcessing={statsFetching}
          className="p-4 lg:p-8 pb-20 lg:pb-8 space-y-6"
        >
          {/* LGA Trucking System Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Total Trucks"
              value={truckingData.totalTrucks.toString()}
              icon={<Truck className="w-6 h-6" />}
              iconBgColor="bg-blue-100 dark:bg-blue-900/30"
              iconColor="text-blue-600 dark:text-blue-400"
            />
            <StatCard
              title="Active Trucks"
              value={truckingData.activeTrucks.toString()}
              icon={<CheckCircle className="w-6 h-6" />}
              iconBgColor="bg-green-100 dark:bg-green-900/30"
              iconColor="text-green-600 dark:text-green-400"
            />
            <StatCard
              title="In Maintenance"
              value={truckingData.maintenanceTrucks.toString()}
              icon={<Wrench className="w-6 h-6" />}
              iconBgColor="bg-yellow-100 dark:bg-yellow-900/30"
              iconColor="text-yellow-600 dark:text-yellow-400"
            />
            <StatCard
              title="Monthly Fuel"
              value={formatCurrency(truckingData.monthlyFuelExpenses)}
              icon={<Fuel className="w-6 h-6" />}
              iconBgColor="bg-purple-100 dark:bg-purple-900/30"
              iconColor="text-purple-600 dark:text-purple-400"
            />
          </div>

          {/* Second Row of Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <StatCard
              title="Monthly Maintenance"
              value={formatCurrency(truckingData.monthlyMaintenanceExpenses)}
              icon={<Wrench className="w-6 h-6" />}
              iconBgColor="bg-orange-100 dark:bg-orange-900/30"
              iconColor="text-orange-600 dark:text-orange-400"
            />
            <StatCard
              title="Payroll Pending"
              value={formatCurrency(truckingData.weeklyPayrollPending)}
              icon={<DollarSign className="w-6 h-6" />}
              iconBgColor="bg-indigo-100 dark:bg-indigo-900/30"
              iconColor="text-indigo-600 dark:text-indigo-400"
            />
            <StatCard
              title="Pending Contributions"
              value={formatCurrency(truckingData.pendingContributions)}
              icon={<FileText className="w-6 h-6" />}
              iconBgColor="bg-pink-100 dark:bg-pink-900/30"
              iconColor="text-pink-600 dark:text-pink-400"
            />
          </div>

          {/* Charts Section - Mobile optimized */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
            {/* Monthly Expense Breakdown Chart */}
            <div className="bg-white dark:bg-[#18181B] border border-black/10 dark:border-white/10 rounded-[14px] p-4 lg:p-6">
              <h4 className="text-sm lg:text-base leading-4 text-[#0A0A0A] dark:text-white mb-4 lg:mb-6">
                Monthly Expense Breakdown
              </h4>
              <div className="overflow-x-auto -mx-4 px-4 lg:mx-0 lg:px-0">
                <div className="min-w-[300px]">
                  <ResponsiveContainer width="100%" height={250} className="lg:!h-[300px]">
                    <BarChart data={truckingData.monthlyExpenseBreakdown}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                      <XAxis
                        dataKey="name"
                        stroke="#9CA3AF"
                        tick={{ fill: '#9CA3AF', fontSize: 10 }}
                        className="lg:text-xs"
                      />
                      <YAxis
                        stroke="#9CA3AF"
                        tick={{ fill: '#9CA3AF', fontSize: 10 }}
                        tickFormatter={(value) => `₱${value / 1000}k`}
                        width={45}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(0, 0, 0, 0.8)',
                          border: 'none',
                          borderRadius: '8px',
                          color: '#fff',
                        }}
                        formatter={(value: number) => formatCurrency(value)}
                      />
                      <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                        {truckingData.monthlyExpenseBreakdown.map((entry, index) => (
                          <rect key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Fuel Efficiency Trend Chart */}
            <div className="bg-white dark:bg-[#18181B] border border-black/10 dark:border-white/10 rounded-[14px] p-4 lg:p-6">
              <h4 className="text-sm lg:text-base leading-4 text-[#0A0A0A] dark:text-white mb-4 lg:mb-6">
                Fuel Efficiency Trend
              </h4>
              <div className="overflow-x-auto -mx-4 px-4 lg:mx-0 lg:px-0">
                <div className="min-w-[300px]">
                  <ResponsiveContainer width="100%" height={250} className="lg:!h-[300px]">
                    <LineChart data={truckingData.fuelEfficiencyTrend}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                      <XAxis
                        dataKey="month"
                        stroke="#9CA3AF"
                        tick={{ fill: '#9CA3AF', fontSize: 10 }}
                        className="lg:text-xs"
                      />
                      <YAxis
                        stroke="#9CA3AF"
                        tick={{ fill: '#9CA3AF', fontSize: 10 }}
                        domain={[7, 9]}
                        width={40}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(0, 0, 0, 0.8)',
                          border: 'none',
                          borderRadius: '8px',
                          color: '#fff',
                        }}
                        formatter={(value: number) => `${value.toFixed(1)} km/L`}
                      />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Line
                        type="monotone"
                        dataKey="efficiency"
                        stroke="#10B981"
                        strokeWidth={2}
                        name="Actual"
                        dot={{ r: 3 }}
                        className="lg:dot-[r-4]"
                      />
                      <Line
                        type="monotone"
                        dataKey="target"
                        stroke="#EF4444"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        name="Target"
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          {/* Status Widgets Section - Mobile optimized */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
            {/* Expiring Registrations Widget */}
            <div className="bg-white dark:bg-[#18181B] border border-black/10 dark:border-white/10 rounded-[14px] p-4 lg:p-6">
              <div className="flex items-center justify-between mb-3 lg:mb-4">
                <h4 className="text-sm lg:text-base leading-4 text-[#0A0A0A] dark:text-white">
                  Expiring Documents
                </h4>
                <Link
                  to="/dashboard/compliance"
                  className="text-xs lg:text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  View All
                </Link>
              </div>
              <div className="space-y-2 lg:space-y-3">
                {truckingData.expiringRegistrations.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-2.5 lg:p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg"
                  >
                    <div className="flex items-center gap-2 lg:gap-3 min-w-0">
                      <AlertTriangle className="w-4 h-4 lg:w-5 lg:h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="font-medium text-sm lg:text-base text-gray-900 dark:text-white truncate">
                          {item.plate}
                        </p>
                        <p className="text-xs lg:text-sm text-gray-600 dark:text-gray-400 truncate">
                          {item.type}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs lg:text-sm font-semibold text-yellow-600 dark:text-yellow-400 whitespace-nowrap ml-2">
                      {item.daysLeft} days
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pending Approvals Widget (Admin Only) */}
            {isAdmin && (
              <div className="bg-white dark:bg-[#18181B] border border-black/10 dark:border-white/10 rounded-[14px] p-4 lg:p-6">
                <div className="flex items-center justify-between mb-3 lg:mb-4">
                  <h4 className="text-sm lg:text-base leading-4 text-[#0A0A0A] dark:text-white">
                    Pending Approvals
                  </h4>
                  <Link
                    to="/dashboard/payroll"
                    className="text-xs lg:text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    View All
                  </Link>
                </div>
                <div className="space-y-2 lg:space-y-3">
                  <div className="flex items-center justify-between p-3 lg:p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                    <div className="flex items-center gap-2 lg:gap-3 min-w-0">
                      <Clock className="w-4 h-4 lg:w-5 lg:h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="font-medium text-sm lg:text-base text-gray-900 dark:text-white">
                          Payroll Approvals
                        </p>
                        <p className="text-xs lg:text-sm text-gray-600 dark:text-gray-400 truncate">
                          {truckingData.pendingPayrollApprovals} employees waiting
                        </p>
                      </div>
                    </div>
                    <span className="px-2 lg:px-3 py-1 bg-blue-600 text-white rounded-full text-xs lg:text-sm font-semibold whitespace-nowrap ml-2">
                      {truckingData.pendingPayrollApprovals}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ProcessingContent>
      </div>
    </>
  );
}
