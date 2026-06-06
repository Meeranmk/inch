// Conversion constants
export const INCHES_TO_FEET_FACTOR = 12;

/**
 * Convert inches to decimal feet
 */
export function inchesToFeet(inches: number): number {
  return inches / INCHES_TO_FEET_FACTOR;
}

/**
 * Convert decimal feet to inches
 */
export function feetToInches(ft: number): number {
  return ft * INCHES_TO_FEET_FACTOR;
}

