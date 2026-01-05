import { useState, useMemo } from 'react';
import {
  Truck,
  Calendar,
  History,
  DollarSign,
  AlertCircle,
  CheckCircle,
  Clock,
} from 'lucide-react';
import { useTripsForDate, useSaveTripRecord, useCurrentTripRate } from './hooks/useTripQueries';
import { TripStatus } from './types';

/**
 * Simplified Trips Page
 *
 * Daily trip recording interface optimized for fast data entry.
 * One row per truck, inline editing, auto-save on blur.
 */

interface TripRowData {
  truck_id: number;
  plate_number: string;
  driver_id?: number;
  driver_name?: string;
  total_trips: number;
  paid_trips: number;
  status: TripStatus;
  record_id?: number;
  isModified: boolean;
}

export function TripsPage() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [editingRows, setEditingRows] = useState<Map<number, number>>(new Map());

  const dateString = selectedDate?.toISOString().split('T')[0] || '';
  const today = new Date().toISOString().split('T')[0];
  const maxDate = today; // Cannot select future dates

  // Queries
  const { data: tripRecords, isLoading } = useTripsForDate(dateString);
  const { data: currentRate } = useCurrentTripRate();
  const saveTripMutation = useSaveTripRecord();

  // Mock truck data (replace with actual hook)
  const trucks = useMemo(
    () => [
      { id: 1, plate_number: 'ABC-1234', driver_id: 1, driver_name: 'Juan Dela Cruz' },
      { id: 2, plate_number: 'XYZ-5678', driver_id: 2, driver_name: 'Pedro Santos' },
      { id: 3, plate_number: 'DEF-9012', driver_id: 3, driver_name: 'Maria Lopez' },
      { id: 4, plate_number: 'GHI-3456', driver_id: 4, driver_name: 'Jose Reyes' },
    ],
    []
  );

  // Merge trucks with trip records
  const rowData: TripRowData[] = useMemo(() => {
    return trucks.map((truck) => {
      const record = tripRecords?.find((r) => r.truck_id === truck.id);
      return {
        truck_id: truck.id,
        plate_number: truck.plate_number,
        driver_id: truck.driver_id,
        driver_name: truck.driver_name,
        total_trips: record?.total_trips || 0,
        paid_trips: record?.paid_trips || 0,
        status: record?.status || 'unpaid',
        record_id: record?.id,
        isModified: false,
      };
    });
  }, [trucks, tripRecords]);

  const handleTripChange = (truckId: number, value: string) => {
    const trips = parseInt(value) || 0;
    setEditingRows((prev) => new Map(prev).set(truckId, trips));
  };

  const handleSave = async (truckId: number) => {
    const trips = editingRows.get(truckId);
    if (trips === undefined) return;

    const row = rowData.find((r) => r.truck_id === truckId);
    if (!row) return;

    // Don't save if value hasn't changed
    if (trips === row.total_trips) {
      setEditingRows((prev) => {
        const next = new Map(prev);
        next.delete(truckId);
        return next;
      });
      return;
    }

    if (!dateString) return;

    try {
      await saveTripMutation.mutateAsync({
        date: dateString,
        truck_id: truckId,
        driver_id: row.driver_id,
        total_trips: trips,
      });

      // Clear editing state
      setEditingRows((prev) => {
        const next = new Map(prev);
        next.delete(truckId);
        return next;
      });
    } catch (error) {
      console.error('Failed to save trip:', error);
      alert('Failed to save trip record. Please try again.');
    }
  };

  const handleBlur = (truckId: number) => {
    handleSave(truckId);
  };

  const handleKeyDown = (e: React.KeyboardEvent, truckId: number) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSave(truckId);
    } else if (e.key === 'Escape') {
      // Cancel editing
      setEditingRows((prev) => {
        const next = new Map(prev);
        next.delete(truckId);
        return next;
      });
    }
  };

  // Calculate summary
  const summary = useMemo(() => {
    const total = rowData.reduce((sum, row) => sum + row.total_trips, 0);
    const paid = rowData.reduce((sum, row) => sum + row.paid_trips, 0);
    const unpaid = total - paid;
    const amount = unpaid * (currentRate?.rate_per_trip || 0);

    return { total, paid, unpaid, amount };
  }, [rowData, currentRate]);

  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-white dark:bg-[#0A0A0A]">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Daily Trip Recording
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Record trips for each truck. Changes are saved automatically.
        </p>
      </div>

      {/* Date Selector & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="date"
              value={dateString}
              onChange={(e) => setSelectedDate(new Date(e.target.value))}
              max={maxDate}
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-[#18181B] text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {dateString === today && (
            <span className="text-sm text-green-600 dark:text-green-400 font-medium">Today</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button className="btn-secondary">
            <History className="w-4 h-4" />
            View History
          </button>
          <button className="btn-secondary">
            <DollarSign className="w-4 h-4" />
            Trip Rates
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Trips</div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{summary.total}</div>
        </div>
        <div className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg p-4">
          <div className="text-sm text-green-600 dark:text-green-400 mb-1">Paid Trips</div>
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {summary.paid}
          </div>
        </div>
        <div className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg p-4">
          <div className="text-sm text-yellow-600 dark:text-yellow-400 mb-1">Unpaid Trips</div>
          <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
            {summary.unpaid}
          </div>
        </div>
        <div className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Unpaid Amount</div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            ₱{summary.amount.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      {/* Trip Recording Table */}
      <div className="bg-white dark:bg-[#18181B] border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden">
        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-[#0A0A0A] border-b border-gray-200 dark:border-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-400 uppercase">
                  Plate Number
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-400 uppercase">
                  Driver
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-600 dark:text-gray-400 uppercase">
                  Trips
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-600 dark:text-gray-400 uppercase">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                    Loading...
                  </td>
                </tr>
              ) : rowData.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                    No trucks available
                  </td>
                </tr>
              ) : (
                rowData.map((row) => {
                  const currentValue = editingRows.has(row.truck_id)
                    ? editingRows.get(row.truck_id)!
                    : row.total_trips;
                  const isSaving = saveTripMutation.isPending;

                  return (
                    <tr
                      key={row.truck_id}
                      className="hover:bg-gray-50 dark:hover:bg-[#0A0A0A] transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Truck className="w-4 h-4 text-gray-400" />
                          <span className="font-medium text-gray-900 dark:text-white">
                            {row.plate_number}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-gray-700 dark:text-gray-300">
                          {row.driver_name || 'Unassigned'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <input
                          type="number"
                          value={currentValue}
                          onChange={(e) => handleTripChange(row.truck_id, e.target.value)}
                          onBlur={() => handleBlur(row.truck_id)}
                          onKeyDown={(e) => handleKeyDown(e, row.truck_id)}
                          min="0"
                          max="99"
                          disabled={isSaving}
                          className="w-20 px-3 py-2 text-center border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-[#18181B] text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <TripStatusBadge totalTrips={row.total_trips} paidTrips={row.paid_trips} />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden p-4 space-y-3">
          {rowData.map((row) => {
            const currentValue = editingRows.has(row.truck_id)
              ? editingRows.get(row.truck_id)!
              : row.total_trips;

            return (
              <div
                key={row.truck_id}
                className="bg-gray-50 dark:bg-[#0A0A0A] border border-gray-200 dark:border-gray-700 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Truck className="w-5 h-5 text-gray-400" />
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {row.plate_number}
                    </span>
                  </div>
                  <TripStatusBadge totalTrips={row.total_trips} paidTrips={row.paid_trips} />
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Driver:{' '}
                    <span className="text-gray-900 dark:text-white">
                      {row.driver_name || 'Unassigned'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-sm text-gray-600 dark:text-gray-400">Trips:</label>
                    <input
                      type="number"
                      value={currentValue}
                      onChange={(e) => handleTripChange(row.truck_id, e.target.value)}
                      onBlur={() => handleBlur(row.truck_id)}
                      min="0"
                      max="99"
                      className="flex-1 px-3 py-2 text-center border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-[#18181B] text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Info Box */}
      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
        <div className="flex gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-800 dark:text-blue-200">
            <p className="font-medium mb-1">Daily Recording Tips:</p>
            <ul className="list-disc list-inside space-y-1 text-blue-700 dark:text-blue-300">
              <li>Enter the number of trips completed by each truck</li>
              <li>Changes are saved automatically when you click outside the input field</li>
              <li>You can update records for the same day as many times as needed</li>
              <li>Current rate: ₱{currentRate?.rate_per_trip.toFixed(2) || '0.00'} per trip</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Trip Status Badge Component
 */
interface TripStatusBadgeProps {
  totalTrips: number;
  paidTrips: number;
}

function TripStatusBadge({ totalTrips, paidTrips }: TripStatusBadgeProps) {
  if (totalTrips === 0) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
        No Trips
      </span>
    );
  }

  if (paidTrips === 0) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400">
        <AlertCircle className="w-3 h-3" />
        Unpaid ({totalTrips})
      </span>
    );
  }

  if (paidTrips === totalTrips) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
        <CheckCircle className="w-3 h-3" />
        Paid ({totalTrips})
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400">
      <Clock className="w-3 h-3" />
      Partial ({paidTrips}/{totalTrips})
    </span>
  );
}
