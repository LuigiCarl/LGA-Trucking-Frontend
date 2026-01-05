import { DollarSign, Fuel, Wrench, Users, FileText, ClipboardCheck } from 'lucide-react';
import { useState } from 'react';
import { StatCard } from '../../components/ui/stat-card';
import { EmptyState } from '../../components/ui/empty-state';
import { useCurrency } from '../../context/CurrencyContext';
import { useMonth } from '../../context/MonthContext';

// Mock data - replace with actual API calls
const mockExpenses = {
  total: 250000,
  fuel: 80000,
  maintenance: 45000,
  payroll: 90000,
  contributions: 25000,
  compliance: 10000,
  breakdown: [
    {
      id: 1,
      date: '2026-01-15',
      category: 'Fuel',
      truck: 'ABC-1234',
      amount: 5000,
      description: 'Fuel refill',
    },
    {
      id: 2,
      date: '2026-01-14',
      category: 'Maintenance',
      truck: 'XYZ-5678',
      amount: 8000,
      description: 'Oil change',
    },
    {
      id: 3,
      date: '2026-01-13',
      category: 'Payroll',
      truck: '-',
      amount: 15000,
      description: 'Weekly salary',
    },
    {
      id: 4,
      date: '2026-01-12',
      category: 'Fuel',
      truck: 'DEF-9012',
      amount: 4500,
      description: 'Fuel refill',
    },
  ],
};

export default function MonthlyExpenses() {
  const { formatCurrency } = useCurrency();
  const { year, month } = useMonth();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'fuel', label: 'Fuel' },
    { value: 'maintenance', label: 'Maintenance' },
    { value: 'payroll', label: 'Payroll' },
    { value: 'contributions', label: 'Contributions' },
    { value: 'compliance', label: 'Compliance' },
  ];

  const filteredExpenses =
    selectedCategory === 'all'
      ? mockExpenses.breakdown
      : mockExpenses.breakdown.filter((e) => e.category.toLowerCase() === selectedCategory);

  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white dark:bg-[#0A0A0A]">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Expenses"
          value={formatCurrency(mockExpenses.total)}
          icon={<DollarSign className="w-6 h-6" />}
          iconBgColor="bg-red-100 dark:bg-red-900/30"
          iconColor="text-red-600 dark:text-red-400"
        />
        <StatCard
          title="Fuel Expenses"
          value={formatCurrency(mockExpenses.fuel)}
          icon={<Fuel className="w-6 h-6" />}
          iconBgColor="bg-blue-100 dark:bg-blue-900/30"
          iconColor="text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title="Maintenance"
          value={formatCurrency(mockExpenses.maintenance)}
          icon={<Wrench className="w-6 h-6" />}
          iconBgColor="bg-yellow-100 dark:bg-yellow-900/30"
          iconColor="text-yellow-600 dark:text-yellow-400"
        />
        <StatCard
          title="Payroll"
          value={formatCurrency(mockExpenses.payroll)}
          icon={<Users className="w-6 h-6" />}
          iconBgColor="bg-green-100 dark:bg-green-900/30"
          iconColor="text-green-600 dark:text-green-400"
        />
        <StatCard
          title="Contributions"
          value={formatCurrency(mockExpenses.contributions)}
          icon={<FileText className="w-6 h-6" />}
          iconBgColor="bg-purple-100 dark:bg-purple-900/30"
          iconColor="text-purple-600 dark:text-purple-400"
        />
        <StatCard
          title="Compliance"
          value={formatCurrency(mockExpenses.compliance)}
          icon={<ClipboardCheck className="w-6 h-6" />}
          iconBgColor="bg-indigo-100 dark:bg-indigo-900/30"
          iconColor="text-indigo-600 dark:text-indigo-400"
        />
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === cat.value
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Expense Breakdown Table */}
      <div className="bg-white dark:bg-[#18181B] rounded-lg border border-black/10 dark:border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-[#27272A] border-b border-black/10 dark:border-white/10">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Truck
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 dark:divide-white/10">
              {filteredExpenses.map((expense) => (
                <tr
                  key={expense.id}
                  className="hover:bg-gray-50 dark:hover:bg-[#27272A] transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {new Date(expense.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">
                      {expense.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {expense.truck}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {expense.description}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium text-gray-900 dark:text-white">
                    {formatCurrency(expense.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredExpenses.length === 0 && (
          <EmptyState
            icon={<DollarSign className="w-full h-full" />}
            title="No expenses found"
            description={`No expenses recorded for the selected category in ${new Date(
              year,
              month - 1
            ).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`}
          />
        )}
      </div>
    </div>
  );
}
