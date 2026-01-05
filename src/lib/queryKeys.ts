/**
 * Query Keys Factory for LGA Trucking Management System
 *
 * Provides type-safe and consistent cache keys for React Query
 */

export const queryKeys = {
  // Dashboard
  dashboard: {
    all: ['dashboard'] as const,
    stats: () => [...queryKeys.dashboard.all, 'stats'] as const,
    summary: () => [...queryKeys.dashboard.all, 'summary'] as const,
  },

  // Trucks
  trucks: {
    all: ['trucks'] as const,
    list: (params?: Record<string, unknown>) => [...queryKeys.trucks.all, 'list', params] as const,
    detail: (id: number) => [...queryKeys.trucks.all, 'detail', id] as const,
  },

  // Fuel Logs
  fuel: {
    all: ['fuel'] as const,
    list: (params?: Record<string, unknown>) => [...queryKeys.fuel.all, 'list', params] as const,
    detail: (id: number) => [...queryKeys.fuel.all, 'detail', id] as const,
    stats: (params?: { truck_id?: number; start_date?: string; end_date?: string }) =>
      [...queryKeys.fuel.all, 'stats', params] as const,
  },

  // Maintenance
  maintenance: {
    all: ['maintenance'] as const,
    list: (params?: Record<string, unknown>) =>
      [...queryKeys.maintenance.all, 'list', params] as const,
    detail: (id: number) => [...queryKeys.maintenance.all, 'detail', id] as const,
    history: (truckId: number) => [...queryKeys.maintenance.all, 'history', truckId] as const,
  },

  // Employees
  employees: {
    all: ['employees'] as const,
    list: (params?: Record<string, unknown>) =>
      [...queryKeys.employees.all, 'list', params] as const,
    detail: (id: number) => [...queryKeys.employees.all, 'detail', id] as const,
  },

  // Payroll
  payroll: {
    all: ['payroll'] as const,
    list: (params?: Record<string, unknown>) => [...queryKeys.payroll.all, 'list', params] as const,
    detail: (id: number) => [...queryKeys.payroll.all, 'detail', id] as const,
    pending: () => [...queryKeys.payroll.all, 'pending'] as const,
  },

  // Contributions
  contributions: {
    all: ['contributions'] as const,
    list: (params?: Record<string, unknown>) =>
      [...queryKeys.contributions.all, 'list', params] as const,
    summary: (params?: { month: string; year: number }) =>
      [...queryKeys.contributions.all, 'summary', params] as const,
  },

  // Compliance
  compliance: {
    all: ['compliance'] as const,
    list: (params?: Record<string, unknown>) =>
      [...queryKeys.compliance.all, 'list', params] as const,
    detail: (id: number) => [...queryKeys.compliance.all, 'detail', id] as const,
    alerts: () => [...queryKeys.compliance.all, 'alerts'] as const,
  },

  // Reports
  reports: {
    all: ['reports'] as const,
    expenses: (params?: { month: string; year: number }) =>
      [...queryKeys.reports.all, 'expenses', params] as const,
    fuel: (params?: { truck_id?: number; start_date?: string; end_date?: string }) =>
      [...queryKeys.reports.all, 'fuel', params] as const,
    maintenance: (params?: { truck_id?: number; start_date?: string; end_date?: string }) =>
      [...queryKeys.reports.all, 'maintenance', params] as const,
    payroll: (params?: { start_date?: string; end_date?: string }) =>
      [...queryKeys.reports.all, 'payroll', params] as const,
  },
};
