import { Plus, Fuel as FuelIcon, TrendingUp, TrendingDown, Filter } from 'lucide-react';
import { useState } from 'react';
import { useFuelLogs } from './useFuelLogs';
import { usePermissions } from '../../hooks/usePermissions';
import { formatCurrency, formatEfficiency } from './fuelCalculations';
import { StatCard } from '../../components/ui/stat-card';
import { EmptyState } from '../../components/ui/empty-state';

export default function Fuel() {
  const { data: fuelLogs, isLoading } = useFuelLogs();
  const { canCreate } = usePermissions('fuel');
  const [selectedTruck, setSelectedTruck] = useState<string>('all');

  const trucks = ['all', 'ABC-1234', 'XYZ-5678', 'DEF-9012'];

  const filteredLogs =
    selectedTruck === 'all'
      ? fuelLogs
      : fuelLogs?.filter((log) => log.truck?.plate_number === selectedTruck);

  // Calculate stats
  const stats = {
    totalCost: filteredLogs?.reduce((sum, log) => sum + log.total_cost, 0) || 0,
    totalLiters: filteredLogs?.reduce((sum, log) => sum + log.fuel_quantity, 0) || 0,
    avgEfficiency: (() => {
      const withEfficiency = filteredLogs?.filter((l) => l.fuel_efficiency) || [];
      if (withEfficiency.length === 0) return 0;
      return (
        withEfficiency.reduce((sum, log) => sum + (log.fuel_efficiency || 0), 0) /
        withEfficiency.length
      );
    })(),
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Fuel Cost"
          value={formatCurrency(stats.totalCost)}
          icon={<FuelIcon className="w-6 h-6" />}
          iconBgColor="bg-blue-100 dark:bg-blue-900/30"
          iconColor="text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title="Total Liters"
          value={`${stats.totalLiters.toFixed(1)} L`}
          icon={<FuelIcon className="w-6 h-6" />}
          iconBgColor="bg-green-100 dark:bg-green-900/30"
          iconColor="text-green-600 dark:text-green-400"
        />
        <StatCard
          title="Average Efficiency"
          value={formatEfficiency(stats.avgEfficiency)}
          icon={<TrendingUp className="w-6 h-6" />}
          iconBgColor="bg-purple-100 dark:bg-purple-900/30"
          iconColor="text-purple-600 dark:text-purple-400"
        />
      </div>

      {/* Filters and Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-500" />
          <select
            value={selectedTruck}
            onChange={(e) => setSelectedTruck(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#18181B] text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Trucks</option>
            {trucks.slice(1).map((truck) => (
              <option key={truck} value={truck}>
                {truck}
              </option>
            ))}
          </select>
        </div>

        {canCreate && (
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
            <Plus className="w-5 h-5" />
            Add Fuel Log
          </button>
        )}
      </div>

      {/* Fuel Logs List */}
      <div className="space-y-4">
        {filteredLogs?.map((log) => (
          <div
            key={log.id}
            className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FuelIcon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {log.truck?.plate_number || 'Unknown Truck'}
                    </h3>
                    <span className="text-sm text-gray-500 dark:text-gray-400">•</span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {formatDate(log.date)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Quantity</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {log.fuel_quantity.toFixed(2)} L
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Total Cost</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {formatCurrency(log.total_cost)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Odometer</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {log.odometer_reading.toLocaleString()} km
                      </p>
                    </div>

                    {log.fuel_efficiency && (
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Efficiency</p>
                        <div className="flex items-center gap-1">
                          <p className="font-medium text-gray-900 dark:text-white">
                            {formatEfficiency(log.fuel_efficiency)}
                          </p>
                          {log.fuel_efficiency > 8 ? (
                            <TrendingUp className="w-4 h-4 text-green-500" />
                          ) : (
                            <TrendingDown className="w-4 h-4 text-red-500" />
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {log.location && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      📍 {log.location}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex gap-2 ml-4">
                <button className="px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                  Edit
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredLogs?.length === 0 && (
        <EmptyState
          icon={<FuelIcon className="w-full h-full" />}
          title="No fuel logs found"
          description="Start tracking fuel consumption by adding your first fuel log."
          action={
            canCreate
              ? {
                  label: 'Add Your First Fuel Log',
                  onClick: () => console.log('Add fuel log'),
                }
              : undefined
          }
        />
      )}
    </div>
  );
}
