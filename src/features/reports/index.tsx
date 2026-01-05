import { BarChart3, Download, Filter } from 'lucide-react';
import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { StatCard } from '../../components/ui/stat-card';

export default function Reports() {
  const [selectedMonth, setSelectedMonth] = useState('2024-01');

  // Mock data for fuel efficiency
  const fuelEfficiencyData = [
    { name: 'ABC-1234', efficiency: 8.5, fill: '#6366F1' },
    { name: 'XYZ-5678', efficiency: 7.2, fill: '#8B5CF6' },
    { name: 'DEF-9012', efficiency: 9.1, fill: '#EC4899' },
    { name: 'GHI-3456', efficiency: 6.8, fill: '#F59E0B' },
  ];

  // Mock data for expense breakdown
  const expenseData = [
    { name: 'Fuel', value: 125000, color: '#3B82F6' },
    { name: 'Maintenance', value: 45000, color: '#F59E0B' },
    { name: 'Payroll', value: 85000, color: '#10B981' },
    { name: 'Contributions', value: 15000, color: '#8B5CF6' },
    { name: 'Compliance', value: 8000, color: '#EF4444' },
  ];

  // Mock data for monthly trends
  const monthlyTrendsData = [
    { month: 'Aug', fuel: 95000, maintenance: 32000, payroll: 75000 },
    { month: 'Sep', fuel: 102000, maintenance: 38000, payroll: 78000 },
    { month: 'Oct', fuel: 110000, maintenance: 42000, payroll: 80000 },
    { month: 'Nov', fuel: 118000, maintenance: 40000, payroll: 82000 },
    { month: 'Dec', fuel: 122000, maintenance: 45000, payroll: 83000 },
    { month: 'Jan', fuel: 125000, maintenance: 45000, payroll: 85000 },
  ];

  const totalExpenses = expenseData.reduce((sum, item) => sum + item.value, 0);
  const avgFuelEfficiency =
    fuelEfficiencyData.reduce((sum, item) => sum + item.efficiency, 0) / fuelEfficiencyData.length;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg shadow-lg p-3">
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {payload[0].payload.name}
          </p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm text-gray-600 dark:text-gray-400">
              {entry.name}:{' '}
              {entry.name.includes('efficiency')
                ? `${entry.value} km/L`
                : formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white dark:bg-[#0A0A0A]">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Expenses"
          value={formatCurrency(totalExpenses)}
          icon={<BarChart3 className="w-6 h-6" />}
          iconBgColor="bg-blue-100 dark:bg-blue-900/30"
          iconColor="text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title="Average Fuel Efficiency"
          value={`${avgFuelEfficiency.toFixed(1)} km/L`}
          icon={<BarChart3 className="w-6 h-6" />}
          iconBgColor="bg-green-100 dark:bg-green-900/30"
          iconColor="text-green-600 dark:text-green-400"
        />
        <StatCard
          title="Active Trucks"
          value="4"
          icon={<BarChart3 className="w-6 h-6" />}
          iconBgColor="bg-purple-100 dark:bg-purple-900/30"
          iconColor="text-purple-600 dark:text-purple-400"
        />
      </div>

      {/* Filters and Actions - Mobile responsive */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 lg:w-5 lg:h-5 text-gray-500 flex-shrink-0" />
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="flex-1 sm:flex-none px-3 lg:px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#18181B] text-sm lg:text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm lg:text-base">
          <Download className="w-4 h-4 lg:w-5 lg:h-5" />
          Export Report
        </button>
      </div>

      {/* Charts Grid - Mobile optimized */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-6 lg:mb-8">
        {/* Fuel Efficiency Chart */}
        <div className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg p-4 lg:p-6">
          <h3 className="text-base lg:text-lg font-semibold text-gray-900 dark:text-white mb-3 lg:mb-4">
            Fuel Efficiency by Truck
          </h3>
          <div className="overflow-x-auto -mx-4 px-4 lg:mx-0 lg:px-0">
            <div className="min-w-[280px]">
              <ResponsiveContainer width="100%" height={250} className="lg:!h-[300px]">
                <BarChart data={fuelEfficiencyData}>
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
                    label={{
                      value: 'km/L',
                      angle: -90,
                      position: 'insideLeft',
                      fill: '#9CA3AF',
                      fontSize: 10,
                    }}
                    width={40}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="efficiency" fill="#6366F1" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Expense Breakdown Pie Chart */}
        <div className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg p-4 lg:p-6">
          <h3 className="text-base lg:text-lg font-semibold text-gray-900 dark:text-white mb-3 lg:mb-4">
            Expense Breakdown
          </h3>
          <ResponsiveContainer width="100%" height={250} className="lg:!h-[300px]">
            <PieChart>
              <Pie
                data={expenseData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={70}
                className="lg:outerRadius-[80]"
                fill="#8884d8"
                dataKey="value"
              >
                {expenseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Trends Chart - Mobile optimized */}
      <div className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg p-4 lg:p-6 mb-6 lg:mb-8">
        <h3 className="text-base lg:text-lg font-semibold text-gray-900 dark:text-white mb-3 lg:mb-4">
          Monthly Expense Trends
        </h3>
        <div className="overflow-x-auto -mx-4 px-4 lg:mx-0 lg:px-0">
          <div className="min-w-[320px]">
            <ResponsiveContainer width="100%" height={280} className="lg:!h-[350px]">
              <BarChart data={monthlyTrendsData}>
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
                  tickFormatter={(value) => `₱${value / 1000}k`}
                  width={45}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ paddingTop: '12px', fontSize: '12px' }}
                  iconType="circle"
                  className="lg:text-sm"
                />
                <Bar dataKey="fuel" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Fuel" />
                <Bar
                  dataKey="maintenance"
                  fill="#F59E0B"
                  radius={[4, 4, 0, 0]}
                  name="Maintenance"
                />
                <Bar dataKey="payroll" fill="#10B981" radius={[4, 4, 0, 0]} name="Payroll" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Summary Table */}
      <div className="mt-8 bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Expense Summary by Category
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-[#0A0A0A] border-b border-gray-200 dark:border-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Percentage
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {expenseData.map((item) => (
                <tr
                  key={item.name}
                  className="hover:bg-gray-50 dark:hover:bg-[#0A0A0A] transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {item.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium text-gray-900 dark:text-white">
                    {formatCurrency(item.value)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-600 dark:text-gray-400">
                    {((item.value / totalExpenses) * 100).toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50 dark:bg-[#0A0A0A] border-t border-gray-200 dark:border-gray-800">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 dark:text-white">
                  Total
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-semibold text-gray-900 dark:text-white">
                  {formatCurrency(totalExpenses)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-semibold text-gray-600 dark:text-gray-400">
                  100%
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
