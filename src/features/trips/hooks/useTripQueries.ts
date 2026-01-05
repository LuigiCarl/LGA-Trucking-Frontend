import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tripService } from '../services/tripService';
import { TripRecordFormData, TripHistoryFilters } from '../types';

/**
 * Query Keys
 */
export const tripKeys = {
  all: ['trips'] as const,
  forDate: (date: string) => ['trips', 'date', date] as const,
  list: (filters: TripHistoryFilters) => ['trips', 'list', filters] as const,
  detail: (id: number) => ['trips', id] as const,
  unpaid: (driverId: number, startDate?: string, endDate?: string) =>
    ['trips', 'unpaid', driverId, startDate, endDate] as const,
  summary: (startDate: string, endDate: string, driverId?: number) =>
    ['trips', 'summary', startDate, endDate, driverId] as const,
  driverPerformance: (startDate: string, endDate: string) =>
    ['trips', 'driver-performance', startDate, endDate] as const,
  currentRate: ['trip-rates', 'current'] as const,
  rates: ['trip-rates'] as const,
};

/**
 * Get trips for a specific date
 */
export function useTripsForDate(date: Date | string) {
  const dateString = typeof date === 'string' ? date : date?.toISOString().split('T')[0] || '';

  return useQuery({
    queryKey: tripKeys.forDate(dateString),
    queryFn: () => tripService.getTripsForDate(dateString),
    staleTime: 1000 * 60 * 5, // 5 minutes
    enabled: !!dateString,
  });
}

/**
 * Get trip records with filters (history view)
 */
export function useTripHistory(filters: TripHistoryFilters) {
  return useQuery({
    queryKey: tripKeys.list(filters),
    queryFn: () => tripService.getTripRecords(filters),
    placeholderData: (previousData) => previousData,
  });
}

/**
 * Get single trip record
 */
export function useTripRecord(id: number, enabled = true) {
  return useQuery({
    queryKey: tripKeys.detail(id),
    queryFn: () => tripService.getTripRecord(id),
    enabled,
  });
}

/**
 * Get unpaid trips for a driver (FIFO order)
 */
export function useUnpaidTrips(driverId: number, startDate?: string, endDate?: string) {
  return useQuery({
    queryKey: tripKeys.unpaid(driverId, startDate, endDate),
    queryFn: () => tripService.getUnpaidTrips(driverId, startDate, endDate),
    enabled: !!driverId,
  });
}

/**
 * Get trip summary
 */
export function useTripSummary(startDate: string, endDate: string, driverId?: number) {
  return useQuery({
    queryKey: tripKeys.summary(startDate, endDate, driverId),
    queryFn: () => tripService.getTripSummary(startDate, endDate, driverId),
  });
}

/**
 * Get driver performance
 */
export function useDriverPerformance(startDate: string, endDate: string) {
  return useQuery({
    queryKey: tripKeys.driverPerformance(startDate, endDate),
    queryFn: () => tripService.getDriverPerformance(startDate, endDate),
  });
}

/**
 * Save (create or update) trip record
 */
export function useSaveTripRecord() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: TripRecordFormData) => tripService.saveTripRecord(data),
    onSuccess: (savedRecord) => {
      // Invalidate and refetch trips for that date
      queryClient.invalidateQueries({ queryKey: tripKeys.forDate(savedRecord.date) });

      // Invalidate driver's unpaid trips
      if (savedRecord.driver_id) {
        queryClient.invalidateQueries({
          queryKey: tripKeys.unpaid(savedRecord.driver_id),
        });
      }

      // Invalidate summaries
      queryClient.invalidateQueries({ queryKey: ['trips', 'summary'] });
      queryClient.invalidateQueries({ queryKey: ['trips', 'driver-performance'] });
    },
  });
}

/**
 * Delete trip record (admin only)
 */
export function useDeleteTripRecord() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => tripService.deleteTripRecord(id),
    onSuccess: () => {
      // Invalidate all trip queries
      queryClient.invalidateQueries({ queryKey: tripKeys.all });
    },
  });
}

/**
 * Get current trip rate
 */
export function useCurrentTripRate() {
  return useQuery({
    queryKey: tripKeys.currentRate,
    queryFn: () => tripService.getCurrentTripRate(),
    staleTime: 1000 * 60 * 30, // 30 minutes (rates don't change often)
  });
}

/**
 * Get trip rate history
 */
export function useTripRates() {
  return useQuery({
    queryKey: tripKeys.rates,
    queryFn: () => tripService.getTripRates(),
    staleTime: 1000 * 60 * 30,
  });
}

/**
 * Create new trip rate (admin only)
 */
export function useCreateTripRate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (rate: Parameters<typeof tripService.createTripRate>[0]) =>
      tripService.createTripRate(rate),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: tripKeys.rates });
      queryClient.invalidateQueries({ queryKey: tripKeys.currentRate });
    },
  });
}
