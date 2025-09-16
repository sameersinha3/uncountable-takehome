export interface ExperimentData {
  inputs: Record<string, number>;
  outputs: Record<string, number>;
}

export interface Dataset {
  [experimentName: string]: ExperimentData;
}

export interface PropertyOption {
  name: string;
  category: 'input' | 'output';
}

export interface ScatterPlotData {
  x: number;
  y: number;
  experimentName: string;
}
