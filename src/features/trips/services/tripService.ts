import api from '../../../lib/api';
import {
  TripRecord,
  TripRecordFormData,
  TripHistoryFilters,
  TripSummary,
  DriverTripPerformance,
  PayrollTripCalculation,
  TripRate,
  TripRecordListResponse,
  TripRecordResponse,
  TripSummaryResponse,
  DriverPerformanceResponse,
  PayrollTripCalculationResponse,
} from '../types';

/**
 * Trip Service
 * API calls for trip management
 */

export const tripService = {
  /**
   * Get trips for a specific date
   */
  getTripsForDate: async (date: string): Promise<TripRecord[]> => {
    const response = await api.get<TripRecordListResponse>('/trip-records', {
      params: {
        date,
        per_page: 100, // Get all for the day
      },
    });
    return response.data.data.data;
  },

  /**
   * Get trip records with filters
   */
  getTripRecords: async (filters: TripHistoryFilters): Promise<TripRecordListResponse['data']> => {
    const response = await api.get<TripRecordListResponse>('/trip-records', {
      params: filters,
    });
    return response.data.data;
  },

  /**
   * Get single trip record
   */
  getTripRecord: async (id: number): Promise<TripRecord> => {
    const response = await api.get<TripRecordResponse>(`/trip-records/${id}`);
    return response.data.data;
  },

  /**
   * Create or update trip record
   */
  saveTripRecord: async (data: TripRecordFormData): Promise<TripRecord> => {
    // If record exists for this truck/date, update it; otherwise create
    const existingRecords = await tripService.getTripsForDate(data.date);
    const existing = existingRecords.find((r) => r.truck_id === data.truck_id);

    if (existing) {
      // Update existing record
      const response = await api.put<TripRecordResponse>(`/trip-records/${existing.id}`, data);
      return response.data.data;
    } else {
      // Create new record
      const response = await api.post<TripRecordResponse>('/trip-records', data);
      return response.data.data;
    }
  },

  /**
   * Delete trip record (admin only)
   */
  deleteTripRecord: async (id: number): Promise<void> => {
    await api.delete(`/trip-records/${id}`);
  },

  /**
   * Get unpaid trips for a driver
   */
  getUnpaidTrips: async (
    driverId: number,
    startDate?: string,
    endDate?: string
  ): Promise<TripRecord[]> => {
    const response = await api.get<TripRecordListResponse>('/trip-records/unpaid', {
      params: {
        driver_id: driverId,
        start_date: startDate,
        end_date: endDate,
        order_by: 'date',
        order_direction: 'asc', // FIFO
        per_page: 1000, // Get all unpaid
      },
    });
    return response.data.data.data;
  },

  /**
   * Get trip summary for a period
   */
  getTripSummary: async (
    startDate: string,
    endDate: string,
    driverId?: number
  ): Promise<TripSummary> => {
    const response = await api.get<TripSummaryResponse>('/trip-records/summary', {
      params: {
        start_date: startDate,
        end_date: endDate,
        driver_id: driverId,
      },
    });
    return response.data.data;
  },

  /**
   * Get driver performance report
   */
  getDriverPerformance: async (
    startDate: string,
    endDate: string
  ): Promise<DriverTripPerformance[]> => {
    const response = await api.get<DriverPerformanceResponse>('/trip-records/driver-performance', {
      params: {
        start_date: startDate,
        end_date: endDate,
      },
    });
    return response.data.data;
  },

  /**
   * Calculate trips for payroll generation
   */
  calculatePayrollTrips: async (
    driverId: number,
    startDate: string,
    endDate: string,
    ratePerTrip: number
  ): Promise<PayrollTripCalculation> => {
    const response = await api.post<PayrollTripCalculationResponse>('/payroll/calculate-trips', {
      driver_id: driverId,
      start_date: startDate,
      end_date: endDate,
      rate_per_trip: ratePerTrip,
    });
    return response.data.data;
  },

  /**
   * Apply FIFO payment to trips (when payroll is marked as paid)
   */
  applyPaymentToTrips: async (
    payrollId: number,
    driverId: number,
    startDate: string,
    endDate: string
  ): Promise<void> => {
    await api.post(`/payroll/${payrollId}/apply-trip-payment`, {
      driver_id: driverId,
      start_date: startDate,
      end_date: endDate,
    });
  },

  /**
   * Get current trip rate
   */
  getCurrentTripRate: async (): Promise<TripRate> => {
    const response = await api.get<{ success: boolean; data: TripRate }>(
      '/settings/trip-rates/current'
    );
    return response.data.data;
  },

  /**
   * Get all trip rates (history)
   */
  getTripRates: async (): Promise<TripRate[]> => {
    const response = await api.get<{ success: boolean; data: TripRate[] }>('/settings/trip-rates');
    return response.data.data;
  },

  /**
   * Create new trip rate (admin only)
   */
  createTripRate: async (
    rate: Omit<TripRate, 'id' | 'created_at' | 'created_by'>
  ): Promise<TripRate> => {
    const response = await api.post<{ success: boolean; data: TripRate }>(
      '/settings/trip-rates',
      rate
    );
    return response.data.data;
  },
};
