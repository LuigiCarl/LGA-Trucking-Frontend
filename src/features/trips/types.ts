/**
 * Trip Management Types
 *
 * Payroll-driven trip tracking with FIFO payment logic
 */

export type TripStatus = 'unpaid' | 'partially_paid' | 'fully_paid';

/**
 * Daily Trip Record
 * One record per truck per day
 */
export interface TripRecord {
  id: number;
  date: string; // YYYY-MM-DD
  truck_id: number;
  driver_id: number;

  // Trip counts
  total_trips: number; // Total trips completed this day
  paid_trips: number; // How many have been paid
  unpaid_trips: number; // Remaining (total - paid)

  // Payment tracking
  rate_per_trip: number; // Rate when trips were recorded
  status: TripStatus;

  // Metadata
  notes?: string;
  created_by: number;
  created_at: string;
  updated_at: string;

  // Relationships (populated by API)
  truck?: {
    id: number;
    plate_number: string;
    make?: string;
    model?: string;
  };
  driver?: {
    id: number;
    full_name: string;
    employee_number?: string;
  };
  payroll_links?: PayrollTripLink[];
}

/**
 * Link between Payroll and Trip Records
 * Tracks which trips were paid in which payroll
 */
export interface PayrollTripLink {
  id: number;
  payroll_id: number;
  trip_record_id: number;
  trips_paid: number; // How many trips from this record were paid
  amount_paid: number; // trips_paid × rate_per_trip
  created_at: string;

  // Populated by API
  payroll?: {
    id: number;
    week_start: string;
    week_end: string;
    status: string;
    payment_date?: string;
  };
}

/**
 * Trip Rate Configuration
 * Admin-managed payment rates per trip
 */
export interface TripRate {
  id: number;
  effective_date: string; // When this rate becomes active
  rate_per_trip: number;
  notes?: string;
  created_by: number;
  created_at: string;
}

/**
 * Form data for creating/updating trip records
 */
export interface TripRecordFormData {
  date: string;
  truck_id: number;
  driver_id?: number; // Optional, can be derived from truck assignment
  total_trips: number;
  notes?: string;
}

/**
 * Filters for trip history
 */
export interface TripHistoryFilters {
  start_date?: string;
  end_date?: string;
  truck_id?: number;
  driver_id?: number;
  status?: TripStatus[];
  search?: string; // Search by plate number or driver name
  page?: number;
  per_page?: number;
  order_by?: 'date' | 'truck_id' | 'driver_id' | 'total_trips';
  order_direction?: 'asc' | 'desc';
}

/**
 * Trip summary statistics
 */
export interface TripSummary {
  total_trips: number;
  paid_trips: number;
  unpaid_trips: number;
  partially_paid_records: number;
  total_amount_paid: number;
  total_amount_unpaid: number;
  average_trips_per_day: number;
}

/**
 * Driver trip performance
 */
export interface DriverTripPerformance {
  driver_id: number;
  driver_name: string;
  total_trips: number;
  paid_trips: number;
  unpaid_trips: number;
  total_earnings: number;
  unpaid_earnings: number;
  average_trips_per_day: number;
  working_days: number;
}

/**
 * Payroll trip calculation result
 */
export interface PayrollTripCalculation {
  driver_id: number;
  start_date: string;
  end_date: string;

  // Trip counts
  total_trips: number;
  unpaid_trips: number;
  trips_to_pay: number;

  // Payment
  rate_per_trip: number;
  amount: number;

  // Breakdown by date (FIFO order)
  trip_records: Array<{
    trip_record_id: number;
    date: string;
    total_trips: number;
    paid_trips: number;
    trips_to_pay: number;
    amount: number;
  }>;
}

/**
 * API Response types
 */
export interface TripRecordListResponse {
  success: boolean;
  data: {
    data: TripRecord[];
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
  };
}

export interface TripRecordResponse {
  success: boolean;
  data: TripRecord;
  message?: string;
}

export interface TripSummaryResponse {
  success: boolean;
  data: TripSummary;
}

export interface DriverPerformanceResponse {
  success: boolean;
  data: DriverTripPerformance[];
}

export interface PayrollTripCalculationResponse {
  success: boolean;
  data: PayrollTripCalculation;
}

/**
 * Validation rules
 */
export const TRIP_VALIDATION = {
  MIN_TRIPS: 0,
  MAX_TRIPS: 99,
  MAX_FUTURE_DAYS: 0, // Cannot enter future dates
  MAX_PAST_DAYS: 365, // Can edit up to 1 year back
} as const;

/**
 * Status badge configuration
 */
export const TRIP_STATUS_CONFIG = {
  unpaid: {
    label: 'Unpaid',
    color: 'yellow',
    icon: 'AlertCircle',
  },
  partially_paid: {
    label: 'Partially Paid',
    color: 'orange',
    icon: 'Clock',
  },
  fully_paid: {
    label: 'Fully Paid',
    color: 'green',
    icon: 'CheckCircle',
  },
} as const;
