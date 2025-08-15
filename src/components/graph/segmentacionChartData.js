import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { Box, Typography } from '@mui/material';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend, ChartDataLabels);

const SegmentacionFrecuencias = ({ analisis }) => {
  if (!analisis?.porcentajes_dominios) {
    return <Typography variant="h6" align="center">No hay datos para mostrar.</Typography>;
  }

  const dominios = Object.keys(analisis.porcentajes_dominios);

  const options = {
    responsive: true,
    plugins: {
      legend: { display: true, position: 'top' },
      datalabels: {
        color: '#000',
        formatter: (value) => `${value}%`,
        font: { weight: 'bold', size: 12 },
        anchor: 'end',
        align: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        title: { display: true, text: 'Porcentaje (%)' },
      },
      x: { title: { display: true, text: 'Categorías' } },
    },
  };

  return (
    <Box sx={{ padding: 3, mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center" sx={{ mb: 4, fontWeight: 'bold' }}>
        Resultados Generales
      </Typography>
      {dominios.map((dominio, idx) => {
        const valores = analisis.porcentajes_dominios[dominio];
        const labels = Object.keys(valores);
        const data = Object.values(valores);

        const chartData = {
          labels,
          datasets: [
            {
              label: dominio,
              data,
              backgroundColor: ['#36a2eb', '#ff6384', '#ffce56', '#4bc0c0', '#9966ff'],
              borderColor: '#fff',
              borderWidth: 1,
            },
          ],
        };

        return (
          <Box key={idx} sx={{ mb: 4, maxWidth: 600, margin: '0 auto' }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center' }}>
              {dominio}
            </Typography>
            <Bar data={chartData} options={options} />
          </Box>
        );
      })}
    </Box>
  );
};

export default SegmentacionFrecuencias;
