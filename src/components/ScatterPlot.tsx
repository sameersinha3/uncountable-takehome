import {
  Chart as ChartJS,
  PointElement,
  Title,
  Tooltip,
  LinearScale,
  Legend,
  TooltipItem,
} from 'chart.js';
import { Scatter } from 'react-chartjs-2';
import { ScatterPlotData } from '../types';

ChartJS.register(
  PointElement,
  Title,
  LinearScale,
  Tooltip,
  Legend
);

interface ScatterPlotProps {
  data: ScatterPlotData[];
  xAxisLabel: string;
  yAxisLabel: string;
  title?: string;
}

export function ScatterPlot({
  data,
  xAxisLabel,
  yAxisLabel,
  title = 'Experiment Data Visualization'
}: ScatterPlotProps) {
  const chartData = {
    datasets: [
      {
        label: 'Experiments',
        data: data.map(point => ({
          x: point.x,
          y: point.y,
          experimentName: point.experimentName
        })),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: { display: true, text: title },
      legend: { display: false },
      tooltip: {
        callbacks: {
          title: (context: TooltipItem<'scatter'>[]) => {
            const point = context[0]?.raw as any;
            return point?.experimentName ? `Experiment: ${point.experimentName}` : 'Experiment Data';
          },
          label: (context: TooltipItem<'scatter'>) => {
            const point = context.raw as any;
            return point ? `${xAxisLabel}: ${point.x}\n${yAxisLabel}: ${point.y}` : '';
          },
        },
      },
    },
    scales: {
      x: { title: { display: true, text: xAxisLabel } },
      y: { title: { display: true, text: yAxisLabel } },
    },
  };

  if (data.length === 0) {
    return (
      <div className="scatter-plot-container">
        <div className="no-data-message">
          <h3>No Data to Display</h3>
          <p>Please select X and Y axis properties to view the scatter plot.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="scatter-plot-container">
      <div className="chart-wrapper">
        <Scatter data={chartData} options={options} />
      </div>
    </div>
  );
}
