export const BOXING_DIVISIONS = [
  { name: 'Flyweight', maxWeight: 52 },
  { name: 'Featherweight', maxWeight: 57 },
  { name: 'Lightweight', maxWeight: 63 },
  { name: 'Welterweight', maxWeight: 69 },
  { name: 'Middleweight', maxWeight: 75 },
  { name: 'Light Heavyweight', maxWeight: 81 },
  { name: 'Heavyweight', maxWeight: 91 },
  { name: 'Super Heavyweight', maxWeight: Infinity },
];

export const calculateDivision = (weightInKg) => {
  const weight = parseFloat(weightInKg);
  if (isNaN(weight) || weight <= 0) return 'Unassigned';
  const division = BOXING_DIVISIONS.find((d) => weight <= d.maxWeight);
  return division ? division.name : 'Super Heavyweight';
};