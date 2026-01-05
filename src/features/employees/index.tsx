import { Users, Plus, Search, Filter, Edit, Trash2, Eye } from 'lucide-react';
import { useState } from 'react';
import { usePermissions } from '../../hooks/usePermissions';
import { StatCard } from '../../components/ui/stat-card';
import { EmptyState } from '../../components/ui/empty-state';

interface Employee {
  id: number;
  name: string;
  role: 'Driver' | 'Helper';
  truckPlate: string;
  contactNumber: string;
  licenseNumber?: string;
  status: 'active' | 'inactive' | 'on-leave';
  hireDate: string;
}

export default function Employees() {
  const { canCreate, canUpdate, canDelete } = usePermissions('employees');

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [truckFilter, setTruckFilter] = useState<string>('all');

  // Mock data - 2 employees per truck (driver and helper)
  const employees: Employee[] = [
    {
      id: 1,
      name: 'Juan Dela Cruz',
      role: 'Driver',
      truckPlate: 'ABC-1234',
      contactNumber: '+63 912 345 6789',
      licenseNumber: 'N01-12-345678',
      status: 'active',
      hireDate: '2022-01-15',
    },
    {
      id: 2,
      name: 'Pedro Santos',
      role: 'Helper',
      truckPlate: 'ABC-1234',
      contactNumber: '+63 923 456 7890',
      status: 'active',
      hireDate: '2022-01-20',
    },
    {
      id: 3,
      name: 'Maria Garcia',
      role: 'Driver',
      truckPlate: 'XYZ-5678',
      contactNumber: '+63 934 567 8901',
      licenseNumber: 'N01-12-987654',
      status: 'active',
      hireDate: '2021-06-10',
    },
    {
      id: 4,
      name: 'Jose Reyes',
      role: 'Helper',
      truckPlate: 'XYZ-5678',
      contactNumber: '+63 945 678 9012',
      status: 'active',
      hireDate: '2021-06-15',
    },
    {
      id: 5,
      name: 'Ana Mendoza',
      role: 'Driver',
      truckPlate: 'DEF-9012',
      contactNumber: '+63 956 789 0123',
      licenseNumber: 'N01-12-456789',
      status: 'on-leave',
      hireDate: '2023-03-01',
    },
    {
      id: 6,
      name: 'Carlos Torres',
      role: 'Helper',
      truckPlate: 'DEF-9012',
      contactNumber: '+63 967 890 1234',
      status: 'active',
      hireDate: '2023-03-05',
    },
  ];

  const trucks = ['all', ...Array.from(new Set(employees.map((e) => e.truckPlate)))];

  // Calculate statistics
  const stats = {
    total: employees.length,
    drivers: employees.filter((e) => e.role === 'Driver').length,
    helpers: employees.filter((e) => e.role === 'Helper').length,
    active: employees.filter((e) => e.status === 'active').length,
  };

  // Filter employees
  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.truckPlate.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || employee.role.toLowerCase() === roleFilter;
    const matchesTruck = truckFilter === 'all' || employee.truckPlate === truckFilter;
    return matchesSearch && matchesRole && matchesTruck;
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
      case 'on-leave':
        return {
          label: 'On Leave',
          className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
        };
      default:
        return {
          label: status,
          className: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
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

  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white dark:bg-[#0A0A0A]">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Total Employees"
          value={stats.total.toString()}
          icon={<Users className="w-6 h-6" />}
          iconBgColor="bg-blue-100 dark:bg-blue-900/30"
          iconColor="text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title="Drivers"
          value={stats.drivers.toString()}
          icon={<Users className="w-6 h-6" />}
          iconBgColor="bg-indigo-100 dark:bg-indigo-900/30"
          iconColor="text-indigo-600 dark:text-indigo-400"
        />
        <StatCard
          title="Helpers"
          value={stats.helpers.toString()}
          icon={<Users className="w-6 h-6" />}
          iconBgColor="bg-purple-100 dark:bg-purple-900/30"
          iconColor="text-purple-600 dark:text-purple-400"
        />
        <StatCard
          title="Active"
          value={stats.active.toString()}
          icon={<Users className="w-6 h-6" />}
          iconBgColor="bg-green-100 dark:bg-green-900/30"
          iconColor="text-green-600 dark:text-green-400"
        />
      </div>

      {/* Search, Filters, and Actions */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full lg:w-auto">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search employees..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#18181B] text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Role Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#18181B] text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Roles</option>
              <option value="driver">Driver</option>
              <option value="helper">Helper</option>
            </select>
          </div>

          {/* Truck Filter */}
          <select
            value={truckFilter}
            onChange={(e) => setTruckFilter(e.target.value)}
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

        {/* Add Employee Button */}
        {canCreate && (
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
            <Plus className="w-5 h-5" />
            Add Employee
          </button>
        )}
      </div>

      {/* Employees Table/Cards */}
      {filteredEmployees.length > 0 ? (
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
                      Role
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Truck
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Contact
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      License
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
                  {filteredEmployees.map((employee) => {
                    const statusConfig = getStatusConfig(employee.status);

                    return (
                      <tr
                        key={employee.id}
                        className="hover:bg-gray-50 dark:hover:bg-[#0A0A0A] transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center">
                              <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900 dark:text-white">
                                {employee.name}
                              </p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                Since {formatDate(employee.hireDate)}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {employee.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          {employee.truckPlate}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          {employee.contactNumber}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                          {employee.licenseNumber || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${statusConfig.className}`}
                          >
                            {statusConfig.label}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                          <div className="flex justify-end gap-2">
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

          {/* Mobile Cards */}
          <div className="lg:hidden space-y-3">
            {filteredEmployees.map((employee) => {
              const statusConfig = getStatusConfig(employee.status);

              return (
                <div
                  key={employee.id}
                  className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                        <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-base text-gray-900 dark:text-white">
                          {employee.name}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {employee.role} • {employee.truckPlate}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${statusConfig.className}`}
                    >
                      {statusConfig.label}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Contact</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {employee.contactNumber}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">License</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {employee.licenseNumber || 'N/A'}
                      </p>
                    </div>
                  </div>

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
          icon={<Users className="w-full h-full" />}
          title={
            searchQuery || roleFilter !== 'all' || truckFilter !== 'all'
              ? 'No employees found'
              : 'No employees yet'
          }
          description={
            searchQuery || roleFilter !== 'all' || truckFilter !== 'all'
              ? 'Try adjusting your search or filters.'
              : 'Get started by adding employees to your trucks.'
          }
          action={
            canCreate && !searchQuery && roleFilter === 'all' && truckFilter === 'all'
              ? {
                  label: 'Add First Employee',
                  onClick: () => console.log('Add employee'),
                }
              : undefined
          }
        />
      )}
    </div>
  );
}
