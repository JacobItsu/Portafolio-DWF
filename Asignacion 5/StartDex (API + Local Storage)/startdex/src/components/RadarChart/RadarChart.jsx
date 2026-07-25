import { useEffect, useRef } from 'react';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';
import { Radar } from 'react-chartjs-2';
import { getStatRadarData, STAT_NAMES } from '../../utils/statCalculations';
import './RadarChart.css';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

function RadarChart({ pokemon1, pokemon2, width = 400, height = 400 }) {
  const chartRef = useRef(null);

  if (!pokemon1 && !pokemon2) {
    return (
      <div className="radar-chart-container empty">
        <div className="radar-empty-state">
          <span className="radar-empty-icon">📊</span>
          <p>Selecciona Pokémon para ver la comparación</p>
        </div>
      </div>
    );
  }

  const data = getStatRadarData(pokemon1, pokemon2);

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: 'var(--text-primary)',
          font: {
            size: 12,
            weight: '600'
          },
          padding: 16,
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'var(--primary-color)',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: function(context) {
            const label = context.dataset.label || '';
            const value = context.parsed.r;
            return `${label}: ${value}`;
          }
        }
      }
    },
    scales: {
      r: {
        angleLines: {
          color: 'var(--border-color)'
        },
        grid: {
          color: 'var(--border-color)'
        },
        pointLabels: {
          color: 'var(--text-primary)',
          font: {
            size: 13,
            weight: '700'
          }
        },
        ticks: {
          backdropColor: 'transparent',
          color: 'var(--text-secondary)',
          font: {
            size: 10
          },
          stepSize: 50
        },
        suggestedMin: 0,
        suggestedMax: 255
      }
    },
    elements: {
      line: {
        borderWidth: 3
      },
      point: {
        radius: 5,
        hoverRadius: 7
      }
    }
  };

  return (
    <div className="radar-chart-container">
      <div className="radar-chart-header">
        <h3>Comparación de Estadísticas</h3>
      </div>
      <div className="radar-chart-wrapper" style={{ width, height }}>
        <Radar ref={chartRef} data={data} options={options} />
      </div>
      <div className="radar-chart-legend-custom">
        {pokemon1 && (
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: 'rgba(255, 99, 132, 1)' }}></span>
            <span className="legend-label">{pokemon1.name}</span>
          </div>
        )}
        {pokemon2 && (
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: 'rgba(54, 162, 235, 1)' }}></span>
            <span className="legend-label">{pokemon2.name}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default RadarChart;
