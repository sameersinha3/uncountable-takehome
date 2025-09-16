import { PropertyOption } from '../types';

interface PropertySelectorProps {
  properties: PropertyOption[];
  xAxisProperty: string | null;
  yAxisProperty: string | null;
  onAxisPropertyChange: (axis: 'x' | 'y', property: string) => void;
  filterProperty: string | null;
  filterMin: string;
  filterMax: string;
  onFilterPropertyChange: (property: string | null) => void;
  onFilterMinChange: (value: string) => void;
  onFilterMaxChange: (value: string) => void;
}

export function PropertySelector({
  properties,
  xAxisProperty,
  yAxisProperty,
  onAxisPropertyChange,
  filterProperty,
  filterMin,
  filterMax,
  onFilterPropertyChange,
  onFilterMinChange,
  onFilterMaxChange
}: PropertySelectorProps) {
  const inputProperties = properties.filter(p => p.category === 'input');
  const outputProperties = properties.filter(p => p.category === 'output');
  const allProperties = properties;

  return (
    <div className="property-selector">
        <h3>Axis Selection</h3>
        <div className="axis-selection">
          <div className="axis-group">
            <label htmlFor="x-axis">X-Axis (Input Properties):</label>
            <select
              id="x-axis"
              value={xAxisProperty || ''}
              onChange={(e) => onAxisPropertyChange('x', e.target.value)}
              className="axis-select"
            >
              <option value="">Select X-axis property</option>
              {inputProperties.map(prop => (
                <option key={`x-${prop.name}`} value={prop.name}>
                  {prop.name}
                </option>
              ))}
            </select>
          </div>
          <div className="axis-group">
            <label htmlFor="y-axis">Y-Axis (Output Properties):</label>
            <select
              id="y-axis"
              value={yAxisProperty || ''}
              onChange={(e) => onAxisPropertyChange('y', e.target.value)}
              className="axis-select"
            >
              <option value="">Select Y-axis property</option>
              {outputProperties.map(prop => (
                <option key={`y-${prop.name}`} value={prop.name}>
                  {prop.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <h3>Filter (optional)</h3>
        <div className="axis-selection">
          <div className="axis-group">
            <label htmlFor="filter-property">Filter Property:</label>
            <select
              id="filter-property"
              value={filterProperty || ''}
              onChange={(e) => onFilterPropertyChange(e.target.value || null)}
              className="axis-select"
            >
              <option value="">No filter</option>
              {allProperties.map(prop => (
                <option key={`f-${prop.name}`} value={prop.name}>
                  {prop.name}
                </option>
              ))}
            </select>
          </div>
          <div className="axis-group">
            <label htmlFor="filter-min">Min:</label>
            <input
              id="filter-min"
              type="number"
              value={filterMin}
              onChange={(e) => onFilterMinChange(e.target.value)}
              className="axis-select"
              placeholder="Min"
            />
          </div>
          <div className="axis-group">
            <label htmlFor="filter-max">Max:</label>
            <input
              id="filter-max"
              type="number"
              value={filterMax}
              onChange={(e) => onFilterMaxChange(e.target.value)}
              className="axis-select"
              placeholder="Max"
            />
          </div>
        </div>
    </div>
  );
}