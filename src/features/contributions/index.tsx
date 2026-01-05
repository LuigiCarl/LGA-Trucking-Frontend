import { FileText, Plus, CheckCircle, Clock, Send } from 'lucide-react';
import { usePermissions } from '../../hooks/usePermissions';
import { StatCard } from '../../components/ui/stat-card';
import { EmptyState } from '../../components/ui/empty-state';

interface ContributionRecord {
  id: number;
  employee: string;
  sss: number;
  pagibig: number;
  philhealth: number;
  total: number;
  status: 'Pending' | 'Generated' | 'Remitted';
  month: string;
}

export default function Contributions() {
  const { canMarkRemitted } = usePermissions('contributions');

  // Mock data
  const contributionRecords: ContributionRecord[] = [
    {
      id: 1,
      employee: 'Juan Dela Cruz',
      sss: 1125,
      pagibig: 200,
      philhealth: 450,
      total: 1775,
      status: 'Pending',
      month: '2024-01',
    },
    {
      id: 2,
      employee: 'Pedro Santos',
      sss: 1125,
      pagibig: 200,
      philhealth: 450,
      total: 1775,
      status: 'Generated',
      month: '2024-01',
    },
    {
      id: 3,
      employee: 'Maria Garcia',
      sss: 900,
      pagibig: 200,
      philhealth: 400,
      total: 1500,
      status: 'Remitted',
      month: '2024-01',
    },
  ];

  const totalSSS = contributionRecords.reduce((sum, record) => sum + record.sss, 0);
  const totalPagibig = contributionRecords.reduce((sum, record) => sum + record.pagibig, 0);
  const totalPhilhealth = contributionRecords.reduce((sum, record) => sum + record.philhealth, 0);
  const grandTotal = contributionRecords.reduce((sum, record) => sum + record.total, 0);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'Pending':
        return {
          icon: <Clock className="w-4 h-4" />,
          className: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
        };
      case 'Generated':
        return {
          icon: <FileText className="w-4 h-4" />,
          className: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
        };
      case 'Remitted':
        return {
          icon: <CheckCircle className="w-4 h-4" />,
          className: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
        };
      default:
        return {
          icon: <Clock className="w-4 h-4" />,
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

  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white dark:bg-[#0A0A0A]">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total SSS"
          value={formatCurrency(totalSSS)}
          icon={<FileText className="w-6 h-6" />}
          iconBgColor="bg-blue-100 dark:bg-blue-900/30"
          iconColor="text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title="Total Pag-IBIG"
          value={formatCurrency(totalPagibig)}
          icon={<FileText className="w-6 h-6" />}
          iconBgColor="bg-green-100 dark:bg-green-900/30"
          iconColor="text-green-600 dark:text-green-400"
        />
        <StatCard
          title="Total PhilHealth"
          value={formatCurrency(totalPhilhealth)}
          icon={<FileText className="w-6 h-6" />}
          iconBgColor="bg-purple-100 dark:bg-purple-900/30"
          iconColor="text-purple-600 dark:text-purple-400"
        />
        <StatCard
          title="Grand Total"
          value={formatCurrency(grandTotal)}
          icon={<FileText className="w-6 h-6" />}
          iconBgColor="bg-orange-100 dark:bg-orange-900/30"
          iconColor="text-orange-600 dark:text-orange-400"
        />
      </div>

      {/* Actions - Mobile responsive */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <h2 className="text-base lg:text-lg font-semibold text-gray-900 dark:text-white">
          Monthly Contributions - January 2024
        </h2>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <button className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm lg:text-base">
            <FileText className="w-4 h-4 lg:w-5 lg:h-5" />
            Generate Report
          </button>
          <button className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm lg:text-base">
            <Plus className="w-4 h-4 lg:w-5 lg:h-5" />
            Generate Batch
          </button>
        </div>
      </div>

      {/* Contributions Table - Desktop Only */}
      {contributionRecords.length > 0 ? (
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
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      SSS
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Pag-IBIG
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      PhilHealth
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Total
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
                  {contributionRecords.map((record) => {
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
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900 dark:text-white">
                          {formatCurrency(record.sss)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900 dark:text-white">
                          {formatCurrency(record.pagibig)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900 dark:text-white">
                          {formatCurrency(record.philhealth)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-semibold text-gray-900 dark:text-white">
                          {formatCurrency(record.total)}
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
                            {record.status === 'Generated' && canMarkRemitted && (
                              <button className="flex items-center gap-1 px-3 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700 transition-colors">
                                <Send className="w-3 h-3" />
                                Mark Remitted
                              </button>
                            )}
                            {record.status === 'Remitted' && (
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
            {contributionRecords.map((record) => {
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
                      <p className="text-sm text-gray-600 dark:text-gray-400">January 2024</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ml-2 ${statusConfig.className}`}
                    >
                      {statusConfig.icon}
                      {record.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">SSS</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {formatCurrency(record.sss)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Pag-IBIG</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {formatCurrency(record.pagibig)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">PhilHealth</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {formatCurrency(record.philhealth)}
                      </p>
                    </div>
                  </div>

                  <div className="mb-3 p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Total</p>
                    <p className="text-base font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(record.total)}
                    </p>
                  </div>

                  <div className="flex gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                    {record.status === 'Generated' && canMarkRemitted && (
                      <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-lg transition-colors">
                        <Send className="w-4 h-4" />
                        Mark Remitted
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
          icon={<FileText className="w-full h-full" />}
          title="No contribution records found"
          description="Generate monthly contributions to start tracking government remittances."
          action={{
            label: 'Generate First Batch',
            onClick: () => console.log('Generate contributions'),
          }}
        />
      )}
    </div>
  );
}
