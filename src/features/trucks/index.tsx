import { Plus, Truck as TruckIcon, Search, Filter, Edit, Trash2, Eye } from 'lucide-react';
import { useState } from 'react';
import { useTrucks } from './useTrucks';
import { usePermissions } from '../../hooks/usePermissions';
import { StatCard } from '../../components/ui/stat-card';
import { EmptyState } from '../../components/ui/empty-state';

export default function Trucks() {
  const { data: trucks, isLoading } = useTrucks();
  const { canCreate, canUpdate, canDelete } = usePermissions('trucks');

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedTruck, setSelectedTruck] = useState<number | null>(null);

  // Calculate summary statistics
  const stats = {
    total: trucks?.length || 0,
    active: trucks?.filter((t) => t.status === 'active').length || 0,
    maintenance: trucks?.filter((t) => t.status === 'maintenance').length || 0,
    inactive: trucks?.filter((t) => t.status === 'inactive').length || 0,
  };

  // Mock additional data for trucks (fuel and maintenance summaries)
  const truckDetails: Record<number, any> = {
    1: {
      currentOdometer: 125340,
      registrationExpiry: '2024-12-15',
      insuranceExpiry: '2024-11-30',
      fuelCost: 45200,
      maintenanceCost: 12500,
      fuelEfficiency: 8.5,
    },
    2: {
      currentOdometer: 98450,
      registrationExpiry: '2024-02-28',
      insuranceExpiry: '2024-03-15',
      fuelCost: 38900,
      maintenanceCost: 8500,
      fuelEfficiency: 7.2,
    },
    3: {
      currentOdometer: 156780,
      registrationExpiry: '2024-01-05',
      insuranceExpiry: '2024-01-10',
      fuelCost: 52000,
      maintenanceCost: 18900,
      fuelEfficiency: 9.1,
    },
  };

  // Filter trucks based on search and status
  const filteredTrucks = trucks?.filter((truck) => {
    const matchesSearch =
      truck.plate_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      `${truck.make} ${truck.model}`.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || truck.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'active':
        return {
          label: 'Active',
          className: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
        };
      case 'inactive':
        return {
          label: 'Inactive',
          className: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
        };
      case 'maintenance':
        return {
          label: 'In Maintenance',
          className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
        };
      case 'retired':
        return {
          label: 'Retired',
          className: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
        };
      default:
        return {
          label: status,
          className: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
        };
    }
  };

  const getExpiryStatus = (expiryDate: string) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return { status: 'expired', color: 'text-red-600 dark:text-red-400', label: 'Expired' };
    } else if (diffDays <= 30) {
      return {
        status: 'expiring',
        color: 'text-yellow-600 dark:text-yellow-400',
        label: `${diffDays}d`,
      };
    }
    return { status: 'valid', color: 'text-green-600 dark:text-green-400', label: 'Valid' };
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div className="flex-1 overflow-y-auto flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white dark:bg-[#0A0A0A]">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Total Trucks"
          value={stats.total.toString()}
          icon={<TruckIcon className="w-6 h-6" />}
          iconBgColor="bg-blue-100 dark:bg-blue-900/30"
          iconColor="text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title="Active"
          value={stats.active.toString()}
          icon={<TruckIcon className="w-6 h-6" />}
          iconBgColor="bg-green-100 dark:bg-green-900/30"
          iconColor="text-green-600 dark:text-green-400"
        />
        <StatCard
          title="In Maintenance"
          value={stats.maintenance.toString()}
          icon={<TruckIcon className="w-6 h-6" />}
          iconBgColor="bg-yellow-100 dark:bg-yellow-900/30"
          iconColor="text-yellow-600 dark:text-yellow-400"
        />
        <StatCard
          title="Inactive"
          value={stats.inactive.toString()}
          icon={<TruckIcon className="w-6 h-6" />}
          iconBgColor="bg-gray-100 dark:bg-gray-900/30"
          iconColor="text-gray-600 dark:text-gray-400"
        />
      </div>

      {/* Search, Filter, and Actions */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full lg:w-auto">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by plate or model..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#18181B] text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#18181B] text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="maintenance">Maintenance</option>
              <option value="inactive">Inactive</option>
              <option value="retired">Retired</option>
            </select>
          </div>
        </div>

        {/* Add Truck Button */}
        {canCreate && (
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
            <Plus className="w-5 h-5" />
            Add Truck
          </button>
        )}
      </div>

      {/* Trucks Table - Desktop / Mobile Card View */}
      {filteredTrucks && filteredTrucks.length > 0 ? (
        <>
          {/* Desktop Table View - Hidden on mobile */}
          <div className="hidden lg:block bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-[#0A0A0A] border-b border-gray-200 dark:border-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Truck
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Odometer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Registration
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Insurance
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Fuel Cost
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Efficiency
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                  {filteredTrucks.map((truck) => {
                    const details = truckDetails[truck.id] || {};
                    const statusConfig = getStatusConfig(truck.status);
                    const regStatus = details.registrationExpiry
                      ? getExpiryStatus(details.registrationExpiry)
                      : null;
                    const insStatus = details.insuranceExpiry
                      ? getExpiryStatus(details.insuranceExpiry)
                      : null;

                    return (
                      <tr
                        key={truck.id}
                        className="hover:bg-gray-50 dark:hover:bg-[#0A0A0A] transition-colors cursor-pointer"
                        onClick={() =>
                          setSelectedTruck(selectedTruck === truck.id ? null : truck.id)
                        }
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                              <TruckIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900 dark:text-white">
                                {truck.plate_number}
                              </p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {truck.make} {truck.model} ({truck.year})
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${statusConfig.className}`}
                          >
                            {statusConfig.label}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900 dark:text-white">
                          {details.currentOdometer
                            ? `${details.currentOdometer.toLocaleString()} km`
                            : '-'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {regStatus ? (
                            <div>
                              <p className="text-sm text-gray-900 dark:text-white">
                                {formatDate(details.registrationExpiry)}
                              </p>
                              <p className={`text-xs font-semibold ${regStatus.color}`}>
                                {regStatus.label}
                              </p>
                            </div>
                          ) : (
                            <span className="text-sm text-gray-500">-</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {insStatus ? (
                            <div>
                              <p className="text-sm text-gray-900 dark:text-white">
                                {formatDate(details.insuranceExpiry)}
                              </p>
                              <p className={`text-xs font-semibold ${insStatus.color}`}>
                                {insStatus.label}
                              </p>
                            </div>
                          ) : (
                            <span className="text-sm text-gray-500">-</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium text-gray-900 dark:text-white">
                          {details.fuelCost ? formatCurrency(details.fuelCost) : '-'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900 dark:text-white">
                          {details.fuelEfficiency ? `${details.fuelEfficiency} km/L` : '-'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                          <div
                            className="flex justify-end gap-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            {canUpdate && (
                              <button
                                className="p-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors"
                                title="Edit"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                            )}
                            {canDelete && (
                              <button
                                className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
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

          {/* Mobile Card View - Visible only on mobile */}
          <div className="lg:hidden space-y-3">
            {filteredTrucks.map((truck) => {
              const details = truckDetails[truck.id] || {};
              const statusConfig = getStatusConfig(truck.status);
              const regStatus = details.registrationExpiry
                ? getExpiryStatus(details.registrationExpiry)
                : null;
              const insStatus = details.insuranceExpiry
                ? getExpiryStatus(details.insuranceExpiry)
                : null;

              return (
                <div
                  key={truck.id}
                  className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg p-4"
                >
                  {/* Header: Truck Info and Status */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                        <TruckIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-base text-gray-900 dark:text-white">
                          {truck.plate_number}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                          {truck.make} {truck.model} ({truck.year})
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${statusConfig.className}`}
                    >
                      {statusConfig.label}
                    </span>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Odometer</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {details.currentOdometer
                          ? `${details.currentOdometer.toLocaleString()} km`
                          : '-'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Fuel Cost</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {details.fuelCost ? formatCurrency(details.fuelCost) : '-'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Efficiency</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {details.fuelEfficiency ? `${details.fuelEfficiency} km/L` : '-'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Registration</p>
                      {regStatus ? (
                        <p className={`text-xs font-semibold ${regStatus.color}`}>
                          {regStatus.label}
                        </p>
                      ) : (
                        <p className="text-sm text-gray-500">-</p>
                      )}
                    </div>
                  </div>

                  {/* Insurance Status */}
                  {insStatus && (
                    <div className="mb-3 p-2 bg-gray-50 dark:bg-gray-900/30 rounded-lg">
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Insurance</p>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-900 dark:text-white">
                          {formatDate(details.insuranceExpiry)}
                        </p>
                        <p className={`text-xs font-semibold ${insStatus.color}`}>
                          {insStatus.label}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                    <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors">
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                    {canUpdate && (
                      <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 rounded-lg transition-colors">
                        <Edit className="w-4 h-4" />
                        Edit
                      </button>
                    )}
                    {canDelete && (
                      <button className="px-3 py-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <EmptyState
          icon={<TruckIcon className="w-full h-full" />}
          title={searchQuery || statusFilter !== 'all' ? 'No trucks found' : 'No trucks in fleet'}
          description={
            searchQuery || statusFilter !== 'all'
              ? 'Try adjusting your search or filters.'
              : 'Get started by adding your first truck to the fleet.'
          }
          action={
            canCreate && !searchQuery && statusFilter === 'all'
              ? {
                  label: 'Add Your First Truck',
                  onClick: () => console.log('Add truck'),
                }
              : undefined
          }
        />
      )}
    </div>
  );
}
