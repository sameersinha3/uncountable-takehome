import { Dataset, PropertyOption, ScatterPlotData } from './types';

export const loadDataset = async (): Promise<Dataset> => {
  try {
    const response = await fetch('/uncountable_fe_dataset.json');
    if (!response.ok) {
      throw new Error('Failed to load dataset');
    }
    return await response.json();
  } catch (error) {
    console.error('Error loading dataset:', error);
    throw error;
  }
};

export const getAllProperties = (dataset: Dataset): PropertyOption[] => {
  const properties: PropertyOption[] = [];
  
  const inputProperties = new Set<string>();
  const outputProperties = new Set<string>();
  
  Object.values(dataset).forEach(experiment => {
    Object.keys(experiment.inputs).forEach(prop => inputProperties.add(prop));
    Object.keys(experiment.outputs).forEach(prop => outputProperties.add(prop));
  });
  
  inputProperties.forEach(prop => {
    properties.push({ name: prop, category: 'input' });
  });
  
  outputProperties.forEach(prop => {
    properties.push({ name: prop, category: 'output' });
  });
  
  return properties.sort((a, b) => {
    if (a.category !== b.category) {
      return a.category === 'input' ? -1 : 1;
    }
    return a.name.localeCompare(b.name);
  });
};

export const generateScatterPlotData = (
  dataset: Dataset,
  xProperty: string,
  yProperty: string
): ScatterPlotData[] => {
  const results: ScatterPlotData[] = [];
  
  Object.entries(dataset).forEach(([experimentName, experiment]) => {
    const xValue = getPropertyValue(experiment, xProperty);
    const yValue = getPropertyValue(experiment, yProperty);
    
    if (xValue !== null && yValue !== null) {
      results.push({
        x: xValue,
        y: yValue,
        experimentName
      });
    }
  });
  
  return results;
};

const getPropertyValue = (experiment: any, property: string): number | null => {
  return experiment.inputs?.[property] ?? experiment.outputs?.[property] ?? null;
};

