/**
 * Fuel Calculations Utility
 *
 * Provides calculation functions for fuel efficiency, distance, and cost metrics
 */

/**
 * Calculate distance traveled based on odometer readings
 *
 * @param currentOdometer - Current odometer reading
 * @param previousOdometer - Previous odometer reading
 * @returns Distance traveled in kilometers
 */
export const calculateDistance = (currentOdometer: number, previousOdometer: number): number => {
  return Math.max(0, currentOdometer - previousOdometer);
};

/**
 * Calculate fuel efficiency (km per liter)
 *
 * @param distance - Distance traveled in km
 * @param fuelQuantity - Fuel consumed in liters
 * @returns Fuel efficiency in km/L
 */
export const calculateFuelEfficiency = (distance: number, fuelQuantity: number): number => {
  if (fuelQuantity <= 0) return 0;
  return Number((distance / fuelQuantity).toFixed(2));
};

/**
 * Calculate cost per kilometer
 *
 * @param totalCost - Total fuel cost
 * @param distance - Distance traveled in km
 * @returns Cost per kilometer
 */
export const calculateCostPerKm = (totalCost: number, distance: number): number => {
  if (distance <= 0) return 0;
  return Number((totalCost / distance).toFixed(2));
};

/**
 * Calculate total fuel cost
 *
 * @param quantity - Fuel quantity in liters
 * @param costPerLiter - Cost per liter
 * @returns Total cost
 */
export const calculateTotalCost = (quantity: number, costPerLiter: number): number => {
  return Number((quantity * costPerLiter).toFixed(2));
};

/**
 * Format currency for display
 *
 * @param amount - Amount to format
 * @returns Formatted currency string
 */
export const formatCurrency = (amount: number): string => {
  return `₱${amount.toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

/**
 * Format fuel efficiency for display
 *
 * @param efficiency - Efficiency in km/L
 * @returns Formatted efficiency string
 */
export const formatEfficiency = (efficiency: number): string => {
  return `${efficiency.toFixed(2)} km/L`;
};
