import { DollarSign, Plus, CheckCircle, Clock, XCircle } from 'lucide-react';
import { usePermissions } from '../../hooks/usePermissions';
import { StatCard } from '../../components/ui/stat-card';
import { EmptyState } from '../../components/ui/empty-state';

interface PayrollRecord {
  id: number;
  employee: string;
  position: string;
  gross: number;
  deductions: number;
  net: number;
  status: 'Pending' | 'Approved' | 'Paid';
  weekEnding: string;
}

export default function Payroll() {
  const { canApprove, canMarkPaid } = usePermissions('payroll');

  // Mock data
  const payrollRecords: PayrollRecord[] = [
    {
      id: 1,
      employee: 'Juan Dela Cruz',
      position: 'Driver',
      gross: 15000,
      deductions: 2000,
      net: 13000,
      status: 'Pending',
      weekEnding: '2024-01-14',
    },
    {
      id: 2,
      employee: 'Pedro Santos',
      position: 'Driver',
      gross: 14500,
      deductions: 1850,
      net: 12650,
      status: 'Approved',
      weekEnding: '2024-01-14',
    },
    {
      id: 3,
      employee: 'Maria Garcia',
      position: 'Mechanic',
      gross: 12000,
      deductions: 1500,
      net: 10500,
      status: 'Paid',
      weekEnding: '2024-01-14',
    },
  ];

  const totalGross = payrollRecords.reduce((sum, record) => sum + record.gross, 0);
  const totalDeductions = payrollRecords.reduce((sum, record) => sum + record.deductions, 0);
  const totalNet = payrollRecords.reduce((sum, record) => sum + record.net, 0);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'Pending':
        return {
          icon: <Clock className="w-4 h-4" />,
          className: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
        };
      case 'Approved':
        return {
          icon: <CheckCircle className="w-4 h-4" />,
          className: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
        };
      case 'Paid':
        return {
          icon: <CheckCircle className="w-4 h-4" />,
          className: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
        };
      default:
        return {
          icon: <XCircle className="w-4 h-4" />,
          className: 'bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400',
        };
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white dark:bg-[#0A0A0A]">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Gross Pay"
          value={formatCurrency(totalGross)}
          icon={<DollarSign className="w-6 h-6" />}
          iconBgColor="bg-blue-100 dark:bg-blue-900/30"
          iconColor="text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title="Total Deductions"
          value={formatCurrency(totalDeductions)}
          icon={<DollarSign className="w-6 h-6" />}
          iconBgColor="bg-red-100 dark:bg-red-900/30"
          iconColor="text-red-600 dark:text-red-400"
        />
        <StatCard
          title="Total Net Pay"
          value={formatCurrency(totalNet)}
          icon={<DollarSign className="w-6 h-6" />}
          iconBgColor="bg-green-100 dark:bg-green-900/30"
          iconColor="text-green-600 dark:text-green-400"
        />
      </div>

      {/* Actions - Mobile responsive */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <h2 className="text-base lg:text-lg font-semibold text-gray-900 dark:text-white">
          Weekly Payroll - Week Ending Jan 14, 2024
        </h2>
        <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm lg:text-base">
          <Plus className="w-4 h-4 lg:w-5 lg:h-5" />
          Generate Payroll
        </button>
      </div>

      {/* Payroll Records Table - Desktop Only */}
      {payrollRecords.length > 0 ? (
        <>
          {/* Desktop Table */}
          <div className="hidden lg:block bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-[#0A0A0A] border-b border-gray-200 dark:border-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Employee
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Position
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Gross Pay
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Deductions
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Net Pay
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                  {payrollRecords.map((record) => {
                    const statusConfig = getStatusConfig(record.status);
                    return (
                      <tr
                        key={record.id}
                        className="hover:bg-gray-50 dark:hover:bg-[#0A0A0A] transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {record.employee}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                          {record.position}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium text-gray-900 dark:text-white">
                          {formatCurrency(record.gross)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-red-600 dark:text-red-400">
                          {formatCurrency(record.deductions)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-semibold text-gray-900 dark:text-white">
                          {formatCurrency(record.net)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig.className}`}
                          >
                            {statusConfig.icon}
                            {record.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                          <div className="flex justify-end gap-2">
                            {record.status === 'Pending' && canApprove && (
                              <button className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                                Approve
                              </button>
                            )}
                            {record.status === 'Approved' && canMarkPaid && (
                              <button className="px-3 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700 transition-colors">
                                Mark Paid
                              </button>
                            )}
                            {record.status === 'Paid' && (
                              <span className="text-xs text-gray-500">Completed</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card View */}
          <div className="lg:hidden space-y-3">
            {payrollRecords.map((record) => {
              const statusConfig = getStatusConfig(record.status);
              return (
                <div
                  key={record.id}
                  className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-base text-gray-900 dark:text-white truncate">
                        {record.employee}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{record.position}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ml-2 ${statusConfig.className}`}
                    >
                      {statusConfig.icon}
                      {record.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Gross Pay</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {formatCurrency(record.gross)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Deductions</p>
                      <p className="text-sm font-medium text-red-600 dark:text-red-400">
                        {formatCurrency(record.deductions)}
                      </p>
                    </div>
                  </div>

                  <div className="mb-3 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Net Pay</p>
                    <p className="text-base font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(record.net)}
                    </p>
                  </div>

                  <div className="flex gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                    {record.status === 'Pending' && canApprove && (
                      <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition-colors">
                        <CheckCircle className="w-4 h-4" />
                        Approve
                      </button>
                    )}
                    {record.status === 'Approved' && canMarkPaid && (
                      <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-lg transition-colors">
                        <DollarSign className="w-4 h-4" />
                        Mark Paid
                      </button>
                    )}
                    <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <EmptyState
          icon={<DollarSign className="w-full h-full" />}
          title="No payroll records found"
          description="Generate payroll to start managing employee payments."
          action={{
            label: 'Generate First Payroll',
            onClick: () => console.log('Generate payroll'),
          }}
        />
      )}
    </div>
  );
}
