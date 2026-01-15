
import { Plate } from './types';

export const DEFAULT_PLATES: Plate[] = [
  // LBS
  { id: 'lb-45', weight: 45, unit: 'lbs', available: true },
  { id: 'lb-35', weight: 35, unit: 'lbs', available: true },
  { id: 'lb-25', weight: 25, unit: 'lbs', available: true },
  { id: 'lb-10', weight: 10, unit: 'lbs', available: true },
  { id: 'lb-5', weight: 5, unit: 'lbs', available: true },
  { id: 'lb-2.5', weight: 2.5, unit: 'lbs', available: true },
  // KG
  { id: 'kg-25', weight: 25, unit: 'kg', available: false },
  { id: 'kg-20', weight: 20, unit: 'kg', available: false },
  { id: 'kg-15', weight: 15, unit: 'kg', available: false },
  { id: 'kg-10', weight: 10, unit: 'kg', available: false },
  { id: 'kg-5', weight: 5, unit: 'kg', available: false },
  { id: 'kg-2.5', weight: 2.5, unit: 'kg', available: false },
  { id: 'kg-2', weight: 2, unit: 'kg', available: false },
  { id: 'kg-1', weight: 1, unit: 'kg', available: false },
  { id: 'kg-0.5', weight: 0.5, unit: 'kg', available: false },
];

export const BAR_WEIGHTS = {
  standard: 45, // lbs
  women: 35,    // lbs
  kg20: 20 * 2.20462, // lbs
  kg15: 15 * 2.20462, // lbs
};
