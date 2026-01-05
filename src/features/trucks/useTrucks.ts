import { useQuery } from '@tanstack/react-query';
import { trucksAPI, Truck } from '../../lib/api';
import { queryKeys } from '../../lib/queryKeys';

export const useTrucks = (params?: Record<string, unknown>) => {
  return useQuery({
    queryKey: queryKeys.trucks.list(params),
    queryFn: () => trucksAPI.getAll(params),
  });
};

export const useTruck = (id: number) => {
  return useQuery({
    queryKey: queryKeys.trucks.detail(id),
    queryFn: () => trucksAPI.getOne(id),
    enabled: !!id,
  });
};
