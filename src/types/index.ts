// Global Type Definitions for LGA Trucking Management System

// ==================== USER & AUTH ====================

export type UserRole = 'admin' | 'encoder';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

// ==================== API RESPONSES ====================

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  per_page: number;
  total: number;
  last_page: number;
  from: number;
  to: number;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
  status?: number;
}

// ==================== TRUCKS ====================

export type TruckStatus = 'active' | 'inactive' | 'maintenance' | 'retired';

export interface Truck {
  id: number;
  plate_number: string;
  make: string;
  model: string;
  year: number;
  vin: string;
  status: TruckStatus;
  created_at: string;
  updated_at: string;
}

export interface TruckFormData {
  plate_number: string;
  make: string;
  model: string;
  year: number;
  vin: string;
  status: TruckStatus;
}

// ==================== FUEL ====================

export interface FuelLog {
  id: number;
  truck_id: number;
  date: string;
  fuel_quantity: number; // liters
  cost_per_liter: number;
  total_cost: number;
  odometer_reading: number;
  location: string;
  receipt_number: string;
  distance_traveled?: number;
  fuel_efficiency?: number; // km per liter
  created_by: number;
  created_at: string;
  updated_at: string;
  truck?: Truck;
}

export interface FuelLogFormData {
  truck_id: number;
  date: string;
  fuel_quantity: number;
  cost_per_liter: number;
  odometer_reading: number;
  location: string;
  receipt_number: string;
}

export interface FuelStats {
  total_cost: number;
  total_liters: number;
  average_efficiency: number;
  total_distance: number;
  cost_per_km: number;
}

export interface TruckFuelSummary {
  truck_id: number;
  truck_plate: string;
  total_cost: number;
  total_liters: number;
  average_efficiency: number;
  last_refuel_date: string;
}

// ==================== MAINTENANCE ====================

export type MaintenanceType = 'preventive' | 'repair';
export type MaintenanceCategory = 
  | 'engine' 
  | 'brakes' 
  | 'tires' 
  | 'electrical' 
  | 'transmission'
  | 'suspension'
  | 'body' 
  | 'other';

export interface MaintenanceRecord {
  id: number;
  truck_id: number;
  date: string;
  type: MaintenanceType;
  category: MaintenanceCategory;
  description: string;
  service_provider: string;
  parts_used?: string;
  labor_cost: number;
  parts_cost: number;
  total_cost: number;
  odometer_reading?: number;
  next_maintenance_date?: string;
  created_by: number;
  created_at: string;
  updated_at: string;
  truck?: Truck;
}

export interface MaintenanceFormData {
  truck_id: number;
  date: string;
  type: MaintenanceType;
  category: MaintenanceCategory;
  description: string;
  service_provider: string;
  parts_used?: string;
  labor_cost: number;
  parts_cost: number;
  odometer_reading?: number;
  next_maintenance_date?: string;
}

export interface MaintenanceSummary {
  total_cost: number;
  preventive_count: number;
  repair_count: number;
  average_cost: number;
  most_common_category: MaintenanceCategory;
}

// ==================== EMPLOYEES ====================

export interface Employee {
  id: number;
  employee_number: string;
  first_name: string;
  last_name: string;
  full_name: string;
  position: string;
  contact_number: string;
  email?: string;
  sss_number?: string;
  pagibig_number?: string;
  philhealth_number?: string;
  tin_number?: string;
  employment_status: 'active' | 'inactive' | 'suspended';
  hire_date: string;
  created_at: string;
  updated_at: string;
}

// ==================== PAYROLL ====================

export type PayrollStatus = 'pending' | 'approved' | 'paid';
export type PaymentMethod = 'cash' | 'bank_transfer' | 'check';

export interface PayrollEntry {
  id: number;
  employee_id: number;
  employee_name: string;
  week_start: string;
  week_end: string;
  basic_pay: number;
  overtime_hours: number;
  overtime_pay: number;
  meal_allowance: number;
  transportation_allowance: number;
  other_allowances: number;
  gross_pay: number;
  sss_employee: number;
  pagibig_employee: number;
  philhealth_employee: number;
  loans: number;
  other_deductions: number;
  total_deductions: number;
  net_pay: number;
  status: PayrollStatus;
  payment_date?: string;
  payment_method?: PaymentMethod;
  notes?: string;
  approved_by?: number;
  approved_at?: string;
  paid_by?: number;
  paid_at?: string;
  created_by: number;
  created_at: string;
  updated_at: string;
  employee?: Employee;
}

export interface PayrollFormData {
  employee_id: number;
  week_start: string;
  week_end: string;
  basic_pay: number;
  overtime_hours: number;
  meal_allowance: number;
  transportation_allowance: number;
  other_allowances: number;
  loans: number;
  other_deductions: number;
  notes?: string;
}

export interface PayrollSummary {
  total_gross_pay: number;
  total_deductions: number;
  total_net_pay: number;
  pending_count: number;
  approved_count: number;
  paid_count: number;
}

// ==================== GOVERNMENT CONTRIBUTIONS ====================

export type ContributionType = 'sss' | 'pagibig' | 'philhealth';
export type ContributionStatus = 'pending' | 'remitted';

export interface Contribution {
  id: number;
  employee_id: number;
  employee_name: string;
  month: string; // YYYY-MM
  type: ContributionType;
  monthly_compensation: number;
  employee_share: number;
  employer_share: number;
  total_contribution: number;
  status: ContributionStatus;
  remittance_date?: string;
  reference_number?: string;
  remitted_by?: number;
  created_at: string;
  updated_at: string;
  employee?: Employee;
}

export interface ContributionSummary {
  month: string;
  sss_employee: number;
  sss_employer: number;
  sss_total: number;
  pagibig_employee: number;
  pagibig_employer: number;
  pagibig_total: number;
  philhealth_employee: number;
  philhealth_employer: number;
  philhealth_total: number;
  total_contribution: number;
  pending_count: number;
  remitted_count: number;
}

export interface RemittanceFormData {
  remittance_date: string;
  reference_number: string;
}

// ==================== COMPLIANCE ====================

export type ComplianceStatus = 'active' | 'expiring_soon' | 'expired' | 'inactive';
export type AlertSeverity = 'critical' | 'warning' | 'info';

export interface ComplianceRecord {
  id: number;
  truck_id: number;
  registration_number: string;
  registration_expiry: string;
  registration_cost: number;
  registration_renewal_date?: string;
  insurance_provider: string;
  insurance_policy_number: string;
  insurance_expiry: string;
  insurance_cost: number;
  insurance_renewal_date?: string;
  smoke_emission_expiry: string;
  smoke_emission_renewal_date?: string;
  lto_compliance_status: string;
  status: ComplianceStatus;
  notes?: string;
  created_by: number;
  created_at: string;
  updated_at: string;
  truck?: Truck;
}

export interface ComplianceFormData {
  truck_id: number;
  registration_number: string;
  registration_expiry: string;
  registration_cost: number;
  insurance_provider: string;
  insurance_policy_number: string;
  insurance_expiry: string;
  insurance_cost: number;
  smoke_emission_expiry: string;
  lto_compliance_status: string;
  notes?: string;
}

export interface ComplianceAlert {
  truck_id: number;
  truck_plate: string;
  alert_type: 'registration' | 'insurance' | 'emission';
  expiry_date: string;
  days_remaining: number;
  severity: AlertSeverity;
}

// ==================== EXPENSES ====================

export type ExpenseCategory = 
  | 'fuel' 
  | 'maintenance' 
  | 'payroll' 
  | 'contributions' 
  | 'registration' 
  | 'insurance'
  | 'other';

export interface MonthlyExpense {
  month: string; // YYYY-MM
  fuel: number;
  maintenance: number;
  payroll: number;
  contributions: number;
  registration: number;
  insurance: number;
  other: number;
  total: number;
}

export interface ExpenseBreakdown {
  category: ExpenseCategory;
  amount: number;
  percentage: number;
  count: number;
}

// ==================== DASHBOARD ====================

export interface DashboardStats {
  monthly_expenses: {
    current_month: number;
    previous_month: number;
    change_percentage: number;
  };
  fuel_summary: {
    total_cost: number;
    total_liters: number;
    average_efficiency: number;
  };
  maintenance_summary: {
    total_cost: number;
    total_records: number;
    scheduled_upcoming: number;
  };
  payroll_summary: {
    pending_approval: number;
    pending_payment: number;
    total_pending_amount: number;
  };
  contribution_summary: {
    pending_remittance: number;
    total_pending_amount: number;
  };
  compliance_summary: {
    active_trucks: number;
    expiring_soon: number;
    expired: number;
  };
}

// ==================== REPORTS ====================

export interface ReportFilters {
  start_date?: string;
  end_date?: string;
  month?: number;
  year?: number;
  truck_id?: number;
  employee_id?: number;
  category?: string;
  status?: string;
}

export interface ExpenseReport {
  period: string;
  total_expenses: number;
  expenses_by_category: ExpenseBreakdown[];
  month_over_month_comparison: {
    month: string;
    amount: number;
  }[];
}

export interface FuelEfficiencyReport {
  truck_id: number;
  truck_plate: string;
  total_cost: number;
  total_liters: number;
  total_distance: number;
  average_efficiency: number;
  cost_per_km: number;
  fuel_logs: FuelLog[];
}

export interface MaintenanceReport {
  truck_id?: number;
  truck_plate?: string;
  total_cost: number;
  preventive_maintenance: {
    count: number;
    cost: number;
  };
  repairs: {
    count: number;
    cost: number;
  };
  cost_by_category: {
    category: MaintenanceCategory;
    cost: number;
    count: number;
  }[];
  records: MaintenanceRecord[];
}

export interface PayrollReport {
  period: string;
  total_gross_pay: number;
  total_deductions: number;
  total_net_pay: number;
  employee_count: number;
  payroll_entries: PayrollEntry[];
}

export interface ContributionReport {
  month: string;
  sss_summary: {
    employee_share: number;
    employer_share: number;
    total: number;
  };
  pagibig_summary: {
    employee_share: number;
    employer_share: number;
    total: number;
  };
  philhealth_summary: {
    employee_share: number;
    employer_share: number;
    total: number;
  };
  grand_total: number;
  remittance_status: {
    pending: number;
    remitted: number;
  };
}

export interface ComplianceReport {
  total_trucks: number;
  active: number;
  expiring_soon: number;
  expired: number;
  inactive: number;
  alerts: ComplianceAlert[];
  compliance_records: ComplianceRecord[];
}

// ==================== FILTERS & SORTING ====================

export interface FilterOptions {
  search?: string;
  status?: string;
  category?: string;
  truck_id?: number;
  employee_id?: number;
  start_date?: string;
  end_date?: string;
  month?: number;
  year?: number;
  page?: number;
  per_page?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

// ==================== PERMISSIONS ====================

export interface Permission {
  module: string;
  can_create: boolean;
  can_read: boolean;
  can_update: boolean;
  can_delete: boolean;
  can_approve?: boolean;
}

export interface RolePermissions {
  role: UserRole;
  permissions: Permission[];
}
