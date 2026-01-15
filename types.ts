
export type Unit = 'lbs' | 'kg';

export interface Plate {
  id: string;
  weight: number;
  unit: Unit;
  available: boolean;
}

export interface CalculationResult {
  platesPerSide: { weight: number; originalUnit: Unit }[];
  totalWeightLbs: number;
  targetReached: boolean;
  remainderLbs: number;
}

export const KG_TO_LBS = 2.20462;
