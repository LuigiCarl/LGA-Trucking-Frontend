import { useQuery } from '@tanstack/react-query';
import { fuelAPI } from '../../lib/api';
import { queryKeys } from '../../lib/queryKeys';

export const useFuelLogs = (params?: Record<string, unknown>) => {
  return useQuery({
    queryKey: queryKeys.fuel.list(params),
    queryFn: () => fuelAPI.getAll(params),
  });
};

export const useFuelLog = (id: number) => {
  return useQuery({
    queryKey: queryKeys.fuel.detail(id),
    queryFn: () => fuelAPI.getOne(id),
    enabled: !!id,
  });
};

export const useFuelStats = (params?: {
  truck_id?: number;
  start_date?: string;
  end_date?: string;
}) => {
  return useQuery({
    queryKey: queryKeys.fuel.stats(params),
    queryFn: () => fuelAPI.getStats(params),
  });
};
