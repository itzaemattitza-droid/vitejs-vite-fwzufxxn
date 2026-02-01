export enum RiskLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

export const rules = [
  {
    id: 'powerLimit',
    description: 'El driver excede potencia máxima',
    check: (input: any) =>
      input.constraints.maxPower &&
      input.constraints.power <= input.constraints.maxPower,
  },
  {
    id: 'volumeTooLow',
    description: 'Volumen insuficiente para bass-reflex',
    check: (input: any) => input.constraints.volume >= 20,
  },
];
