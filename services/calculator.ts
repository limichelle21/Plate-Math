
import { Plate, Unit, CalculationResult, KG_TO_LBS } from '../types';

export const convertToLbs = (weight: number, unit: Unit): number => {
  return unit === 'kg' ? weight * KG_TO_LBS : weight;
};

export const calculatePlates = (
  targetWeightLbs: number,
  barWeightLbs: number,
  availablePlates: Plate[]
): CalculationResult => {
  const weightToLoad = targetWeightLbs - barWeightLbs;
  
  if (weightToLoad <= 0.0001) {
    return {
      platesPerSide: [],
      totalWeightLbs: barWeightLbs,
      targetReached: true,
      remainderLbs: 0
    };
  }

  // Weight required on each side
  let remainingPerSide = weightToLoad / 2;
  
  // Combine all available plates into one pool, sorted by their absolute weight in LBS
  const sortedPlates = availablePlates
    .filter(p => p.available)
    .map(p => ({
      ...p,
      weightInLbs: convertToLbs(p.weight, p.unit)
    }))
    .sort((a, b) => b.weightInLbs - a.weightInLbs);

  const platesPerSide: { weight: number; originalUnit: Unit }[] = [];
  
  // Greedy algorithm: systematically pick the largest available plate (LB or KG) 
  // that doesn't exceed the current remaining target for one side.
  for (const plate of sortedPlates) {
    // Using a 0.0001 epsilon to handle floating point precision issues with KG/LB conversion
    while (remainingPerSide >= plate.weightInLbs - 0.0001) {
      platesPerSide.push({ weight: plate.weight, originalUnit: plate.unit });
      remainingPerSide -= plate.weightInLbs;
      
      // Safety break for extremely small/zero weights
      if (plate.weightInLbs < 0.0001) break;
    }
  }

  const loadedPlatesWeightLbs = platesPerSide.reduce((sum, p) => sum + convertToLbs(p.weight, p.originalUnit), 0) * 2;
  const totalWeightLbs = loadedPlatesWeightLbs + barWeightLbs;

  return {
    platesPerSide,
    totalWeightLbs: totalWeightLbs,
    targetReached: Math.abs(totalWeightLbs - targetWeightLbs) < 0.1,
    remainderLbs: targetWeightLbs - totalWeightLbs
  };
};
