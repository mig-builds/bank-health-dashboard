import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from 'chart.js';
import { computeCapitalRatio } from '../utils/formatting';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

function formatQuarter(repdte) {
  const year = repdte.slice(0, 4);
  const month = repdte.slice(4, 6);
  return `${year}-${month}`;
}

function HistoryChart({ history }) {
  if (!history || history.length === 0) {
    return <p className="empty-message">No historical data available</p>;
  }

  const chartData = {
    labels: history.map((row) => formatQuarter(row.REPDTE)),
    datasets: [
      {
        label: 'Capital Ratio (%)',
        data: history.map((row) => computeCapitalRatio(row.ASSET, row.EQ)),
        borderColor: '#dc2626',
        backgroundColor: 'rgba(220, 38, 38, 0.15)',
        yAxisID: 'y',
        tension: 0.2
      },
      {
        label: 'Total Assets (thousands USD)',
        data: history.map((row) => row.ASSET),
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.1)',
        yAxisID: 'y1',
        tension: 0.2
      }
    ]
  };

  const options = {
    scales: {
      y: { type: 'linear', position: 'left', title: { display: true, text: 'Capital Ratio (%)' } },
      y1: { type: 'linear', position: 'right', grid: { drawOnChartArea: false }, title: { display: true, text: 'Assets' } }
    }
  };

  return (
    <div className="history-chart">
      <h3>Quarterly History</h3>
      <Line data={chartData} options={options} />
    </div>
  );
}

export default HistoryChart;

// add note
