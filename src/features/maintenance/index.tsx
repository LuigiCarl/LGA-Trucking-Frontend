import { Wrench, Plus, Filter, Calendar } from 'lucide-react';
import { useState } from 'react';
import { usePermissions } from '../../hooks/usePermissions';
import { StatCard } from '../../components/ui/stat-card';
import { EmptyState } from '../../components/ui/empty-state';

interface MaintenanceRecord {
  id: number;
  truck: string;
  type: 'Preventive' | 'Corrective' | 'Inspection';
  description: string;
  cost: number;
  date: string;
  mechanic: string;
}

export default function Maintenance() {
  const { canCreate } = usePermissions('maintenance');
  const [selectedTruck, setSelectedTruck] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');

  // Mock data
  const maintenanceRecords: MaintenanceRecord[] = [
    {
      id: 1,
      truck: 'ABC-1234',
      type: 'Preventive',
      description: 'Oil change and filter replacement',
      cost: 3500,
      date: '2024-01-15',
      mechanic: 'Juan Dela Cruz',
    },
    {
      id: 2,
      truck: 'XYZ-5678',
      type: 'Corrective',
      description: 'Brake pad replacement',
      cost: 8500,
      date: '2024-01-12',
      mechanic: 'Pedro Santos',
    },
    {
      id: 3,
      truck: 'DEF-9012',
      type: 'Inspection',
      description: 'Annual safety inspection',
      cost: 2000,
      date: '2024-01-10',
      mechanic: 'Maria Garcia',
    },
  ];

  const trucks = ['all', 'ABC-1234', 'XYZ-5678', 'DEF-9012'];
  const types = ['all', 'Preventive', 'Corrective', 'Inspection'];

  const filteredRecords = maintenanceRecords.filter((record) => {
    const matchTruck = selectedTruck === 'all' || record.truck === selectedTruck;
    const matchType = selectedType === 'all' || record.type === selectedType;
    return matchTruck && matchType;
  });

  const totalCost = filteredRecords.reduce((sum, record) => sum + record.cost, 0);
  const avgCost = filteredRecords.length > 0 ? totalCost / filteredRecords.length : 0;

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Preventive':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
      case 'Corrective':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400';
      case 'Inspection':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400';
      default:
        return 'bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400';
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
          title="Total Maintenance Cost"
          value={formatCurrency(totalCost)}
          icon={<Wrench className="w-6 h-6" />}
          iconBgColor="bg-orange-100 dark:bg-orange-900/30"
          iconColor="text-orange-600 dark:text-orange-400"
        />
        <StatCard
          title="Total Records"
          value={filteredRecords.length.toString()}
          icon={<Calendar className="w-6 h-6" />}
          iconBgColor="bg-blue-100 dark:bg-blue-900/30"
          iconColor="text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title="Average Cost"
          value={formatCurrency(avgCost)}
          icon={<Wrench className="w-6 h-6" />}
          iconBgColor="bg-purple-100 dark:bg-purple-900/30"
          iconColor="text-purple-600 dark:text-purple-400"
        />
      </div>

      {/* Filters and Actions */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap items-center gap-3">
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

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#18181B] text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Types</option>
            {types.slice(1).map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {canCreate && (
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
            <Plus className="w-5 h-5" />
            Add Maintenance Record
          </button>
        )}
      </div>

      {/* Maintenance Records Table */}
      {filteredRecords.length > 0 ? (
        <div className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-[#0A0A0A] border-b border-gray-200 dark:border-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Truck
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Mechanic
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Cost
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {filteredRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="hover:bg-gray-50 dark:hover:bg-[#0A0A0A] transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {formatDate(record.date)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      {record.truck}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(
                          record.type
                        )}`}
                      >
                        {record.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                      {record.description}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                      {record.mechanic}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-right text-gray-900 dark:text-white">
                      {formatCurrency(record.cost)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          icon={<Wrench className="w-full h-full" />}
          title="No maintenance records found"
          description="Start tracking maintenance and repairs by adding your first record."
          action={
            canCreate
              ? {
                  label: 'Add Your First Record',
                  onClick: () => console.log('Add record'),
                }
              : undefined
          }
        />
      )}
    </div>
  );
}
