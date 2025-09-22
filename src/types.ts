export interface HandPercentages {
  raise: number;
  call: number;
  fold: number;
  allin: number;
}

export interface HandStrategy {
  hand: string;
  percentages: HandPercentages;
}

export interface PositionStrategy {
  [action: string]: HandStrategy[];
}

export interface Strategy {
  name: string;
  description: string;
  positions: {
    [position: string]: {
      [action: string]: HandStrategy[];
    };
  };
} 