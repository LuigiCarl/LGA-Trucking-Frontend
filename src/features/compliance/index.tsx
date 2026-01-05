import { ClipboardCheck, Plus, AlertTriangle, CheckCircle, XCircle, Calendar } from 'lucide-react';
import { usePermissions } from '../../hooks/usePermissions';
import { StatCard } from '../../components/ui/stat-card';
import { EmptyState } from '../../components/ui/empty-state';

interface ComplianceRecord {
  id: number;
  truck: string;
  registrationExpiry: string;
  insuranceExpiry: string;
  lastInspection: string;
  status: 'Active' | 'Expiring Soon' | 'Expired';
}

export default function Compliance() {
  const { canCreate } = usePermissions('compliance');

  // Mock data
  const complianceRecords: ComplianceRecord[] = [
    {
      id: 1,
      truck: 'ABC-1234',
      registrationExpiry: '2024-12-15',
      insuranceExpiry: '2024-11-30',
      lastInspection: '2024-01-10',
      status: 'Active',
    },
    {
      id: 2,
      truck: 'XYZ-5678',
      registrationExpiry: '2024-02-28',
      insuranceExpiry: '2024-03-15',
      lastInspection: '2023-12-20',
      status: 'Expiring Soon',
    },
    {
      id: 3,
      truck: 'DEF-9012',
      registrationExpiry: '2024-01-05',
      insuranceExpiry: '2024-01-10',
      lastInspection: '2023-11-15',
      status: 'Expired',
    },
  ];

  const activeCount = complianceRecords.filter((r) => r.status === 'Active').length;
  const expiringSoonCount = complianceRecords.filter((r) => r.status === 'Expiring Soon').length;
  const expiredCount = complianceRecords.filter((r) => r.status === 'Expired').length;

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'Active':
        return {
          icon: <CheckCircle className="w-4 h-4" />,
          className: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
        };
      case 'Expiring Soon':
        return {
          icon: <AlertTriangle className="w-4 h-4" />,
          className: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
        };
      case 'Expired':
        return {
          icon: <XCircle className="w-4 h-4" />,
          className: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
        };
      default:
        return {
          icon: <ClipboardCheck className="w-4 h-4" />,
          className: 'bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400',
        };
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getDaysUntilExpiry = (expiryDate: string) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white dark:bg-[#0A0A0A]">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Trucks"
          value={complianceRecords.length.toString()}
          icon={<ClipboardCheck className="w-6 h-6" />}
          iconBgColor="bg-blue-100 dark:bg-blue-900/30"
          iconColor="text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title="Active"
          value={activeCount.toString()}
          icon={<CheckCircle className="w-6 h-6" />}
          iconBgColor="bg-green-100 dark:bg-green-900/30"
          iconColor="text-green-600 dark:text-green-400"
        />
        <StatCard
          title="Expiring Soon"
          value={expiringSoonCount.toString()}
          icon={<AlertTriangle className="w-6 h-6" />}
          iconBgColor="bg-yellow-100 dark:bg-yellow-900/30"
          iconColor="text-yellow-600 dark:text-yellow-400"
        />
        <StatCard
          title="Expired"
          value={expiredCount.toString()}
          icon={<XCircle className="w-6 h-6" />}
          iconBgColor="bg-red-100 dark:bg-red-900/30"
          iconColor="text-red-600 dark:text-red-400"
        />
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Truck Registration & Compliance
        </h2>
        {canCreate && (
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
            <Plus className="w-5 h-5" />
            Update Registration
          </button>
        )}
      </div>

      {/* Compliance Records */}
      {complianceRecords.length > 0 ? (
        <div className="space-y-4">
          {complianceRecords.map((record) => {
            const statusConfig = getStatusConfig(record.status);
            const regDays = getDaysUntilExpiry(record.registrationExpiry);
            const insDays = getDaysUntilExpiry(record.insuranceExpiry);

            return (
              <div
                key={record.id}
                className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                      <ClipboardCheck className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {record.truck}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig.className} mt-1`}
                      >
                        {statusConfig.icon}
                        {record.status}
                      </span>
                    </div>
                  </div>

                  <button className="px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                    Update
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 dark:bg-[#0A0A0A] rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">
                        Registration Expiry
                      </p>
                    </div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {formatDate(record.registrationExpiry)}
                    </p>
                    <p
                      className={`text-xs mt-1 ${
                        regDays < 0
                          ? 'text-red-600 dark:text-red-400'
                          : regDays < 30
                          ? 'text-yellow-600 dark:text-yellow-400'
                          : 'text-green-600 dark:text-green-400'
                      }`}
                    >
                      {regDays < 0
                        ? `Expired ${Math.abs(regDays)} days ago`
                        : regDays === 0
                        ? 'Expires today'
                        : `${regDays} days remaining`}
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-[#0A0A0A] rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">
                        Insurance Expiry
                      </p>
                    </div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {formatDate(record.insuranceExpiry)}
                    </p>
                    <p
                      className={`text-xs mt-1 ${
                        insDays < 0
                          ? 'text-red-600 dark:text-red-400'
                          : insDays < 30
                          ? 'text-yellow-600 dark:text-yellow-400'
                          : 'text-green-600 dark:text-green-400'
                      }`}
                    >
                      {insDays < 0
                        ? `Expired ${Math.abs(insDays)} days ago`
                        : insDays === 0
                        ? 'Expires today'
                        : `${insDays} days remaining`}
                    </p>
                  </div>

                  <div className="bg-gray-50 dark:bg-[#0A0A0A] rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <ClipboardCheck className="w-4 h-4 text-gray-500" />
                      <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">
                        Last Inspection
                      </p>
                    </div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {formatDate(record.lastInspection)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={<ClipboardCheck className="w-full h-full" />}
          title="No compliance records found"
          description="Start tracking truck registration and compliance documents."
          action={
            canCreate
              ? {
                  label: 'Add Your First Record',
                  onClick: () => console.log('Add compliance'),
                }
              : undefined
          }
        />
      )}
    </div>
  );
}
