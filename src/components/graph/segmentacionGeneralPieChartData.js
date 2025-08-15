import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Box, Typography } from '@mui/material';

ChartJS.register(ArcElement, Tooltip, Legend);

const colorMap = {
  Nulo: '#4caf50',
  Bajo: '#36a2eb',
  Medio: '#ffce56',
  Alto: '#ff9800',
  'Muy alto': '#f44336',
};

const segmentacionGeneralPieChartData = ({ analisis }) => {
  if (!analisis?.porcentajes_dominios) {
    return <Typography variant="h6" align="center">No hay datos para mostrar.</Typography>;
  }

  // Inicializamos el conteo
  const nivelesRiesgo = { Nulo: 0, Bajo: 0, Medio: 0, Alto: 0, 'Muy alto': 0 };

  // Recorremos cada dominio y encontramos el nivel con mayor porcentaje
  Object.values(analisis.porcentajes_dominios).forEach(valores => {
    const nivelMax = Object.entries(valores).reduce(
      (max, [nivel, porcentaje]) =>
        porcentaje > max.porcentaje ? { nivel, porcentaje } : max,
      { nivel: null, porcentaje: -Infinity }
    ).nivel;

    if (nivelMax && nivelesRiesgo[nivelMax] !== undefined) {
      nivelesRiesgo[nivelMax]++;
    }
  });

  // Filtramos niveles con al menos 1
  const labels = Object.keys(nivelesRiesgo).filter(nivel => nivelesRiesgo[nivel] > 0);
  const data = labels.map(nivel => nivelesRiesgo[nivel]);

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Cantidad de Dimensiones',
        data,
        backgroundColor: labels.map(nivel => colorMap[nivel] || '#ccc'),
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
    },
  };

  return (
    <Box sx={{ p: 3, mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center" sx={{ mb: 4, fontWeight: 'bold' }}>
        Distribución de Niveles de Riesgo por Dimensiones
      </Typography>
      <Box sx={{ maxWidth: 500, mx: 'auto' }}>
        <Pie data={chartData} options={options} />
      </Box>
    </Box>
  );
};

export default segmentacionGeneralPieChartData;
