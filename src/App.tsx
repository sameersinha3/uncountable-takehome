import { useState, useEffect } from 'react';
import { Dataset, PropertyOption } from './types';
import { loadDataset, getAllProperties, generateScatterPlotData } from './dataUtils';
import { PropertySelector } from './components/PropertySelector';
import { ScatterPlot } from './components/ScatterPlot';
import './App.css';

function App() {
  const [dataset, setDataset] = useState<Dataset | null>(null);
  const [properties, setProperties] = useState<PropertyOption[]>([]);
  const [xAxisProperty, setXAxisProperty] = useState<string | null>(null);
  const [yAxisProperty, setYAxisProperty] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filterProperty, setFilterProperty] = useState<string | null>(null);
  const [filterMin, setFilterMin] = useState<string>('');
  const [filterMax, setFilterMax] = useState<string>('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await loadDataset();
        setDataset(data);
        setProperties(getAllProperties(data));
        setError(null);
      } catch (err) {
        setError('Failed to load dataset. Please try again.');
        console.error('Error loading dataset:', err);
      }
    };
    loadData();
  }, []);


  const handleAxisPropertyChange = (axis: 'x' | 'y', property: string) => {
    if (axis === 'x') {
      setXAxisProperty(property || null);
    } else {
      setYAxisProperty(property || null);
    }
  };

  const getScatterPlotData = () => {
    if (!dataset || !xAxisProperty || !yAxisProperty) {
      return [];
    }
    
    const baseData = generateScatterPlotData(
      dataset,
      xAxisProperty,
      yAxisProperty
    );

    if (!filterProperty) return baseData;

    const min = parseFloat(filterMin);
    const max = parseFloat(filterMax);
    const hasMin = !Number.isNaN(min);
    const hasMax = !Number.isNaN(max);

    return baseData.filter(point => {
      const experiment = dataset[point.experimentName];
      const value = (experiment.inputs as any)?.[filterProperty] ?? (experiment.outputs as any)?.[filterProperty];
      if (value == null || typeof value !== 'number') return false;
      if (hasMin && value < min) return false;
      if (hasMax && value > max) return false;
      return true;
    });
  };

  if (error) {
    return (
      <div className="App">
        <h2>Error</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="app-header">
        <h1>Uncountable Data Visualization</h1>
      </header>
      
        <div className="app-layout">
          <div className="sidebar">
            <PropertySelector
              properties={properties}
              xAxisProperty={xAxisProperty}
              yAxisProperty={yAxisProperty}
              onAxisPropertyChange={handleAxisPropertyChange}
              filterProperty={filterProperty}
              filterMin={filterMin}
              filterMax={filterMax}
              onFilterPropertyChange={setFilterProperty}
              onFilterMinChange={setFilterMin}
              onFilterMaxChange={setFilterMax}
            />
          </div>
          
          <section className="chart-section">
            <ScatterPlot
              data={getScatterPlotData()}
              xAxisLabel={xAxisProperty || 'X-Axis'}
              yAxisLabel={yAxisProperty || 'Y-Axis'}
              title={xAxisProperty && yAxisProperty 
                ? `${yAxisProperty} vs ${xAxisProperty}` 
                : 'Experiment Data Visualization'
              }
            />
          </section>
        </div>
    </div>
  );
}

export default App;
