
export type LogicGateType = 'AND' | 'OR' | 'XOR';

export interface DataPoint {
  x1: number;
  x2: number;
  y: number;
  id: string;
}

export interface Weights {
  w1: number;
  w2: number;
  b: number;
}

export interface TrainingStep {
  epoch: number;
  pointId: string;
  x1: number;
  x2: number;
  targetY: number;
  z: number;
  yHat: number;
  error: number;
  weights: Weights;
  accuracy: number;
}
