import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { Box, Typography  } from '@mui/material';

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

const colorMap = {
  Nulo: '#4caf50',
  Bajo: '#ffeb3b',
  Medio: '#ff9800',
  Alto: '#f44336',
  'Muy alto': '#b71c1c',
};


const AnalisisResultadosGenerales = ({ analisis }) => {
  if (!analisis) return null;

  const calificacionData = analisis.resultados_generales.calificacion_final || {};
  const [nivel, porcentaje] = Object.entries(calificacionData)[0] || ['Sin datos', 0];
  const Color = colorMap[nivel] || '#ccc';

  const chartData = {
    labels: Object.keys(calificacionData),
    datasets: [
      {
        label: 'Calificación Final',
        data: Object.values(calificacionData),
        backgroundColor: [
          '#4caf50', // Nulo
          '#ffeb3b', // Bajo
          '#ff9800', // Medio
          '#f44336', // Alto
          '#b71c1c', // Muy alto
        ],
        borderColor: '#fff',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      datalabels: {
        color: '#000',
        formatter: (value) => `${value}%`,
        font: { weight: 'bold', size: 10 },
      },
    },
  };

  return (
    <Box sx={{ padding: 2 }}>
      <Box display="flex" justifyContent="space-between" width="100%">
        <Box
          sx={{
            width: '48%',
            height: 100,
            backgroundColor: 'transparent',
            color: 'black',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-start',
            padding: 2,
            textAlign: 'left', 
          }}
        >
          <h3 style={{ fontSize: '1.5rem', margin: 0 }}>
            Resultados Generales del Cuestionario {analisis.cuestionario_id}
          </h3>
          <p style={{ fontSize: '1.2rem', margin: 0 }}>
            Muestra Calculada: {analisis.tamano_muestra.muestra_calculada}
          </p>
        </Box>

        <Box
          sx={{
            width: '48%',
            height: 250,
            backgroundColor: 'transparent',
            color: 'black',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'center',
            padding: 2,
          }}
        >
          <Box
            sx={{
              width: '80%',
              backgroundColor: `${Color}`,
              borderRadius: 2,
              padding: 2,
              marginBottom: 2,
              textAlign: 'center',
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#fff' }}>
              Calificación Final: {nivel}
            </Typography>
          </Box>
          <Box sx={{ width: '100%', maxWidth: 180 }}>
            <Pie data={chartData} options={options} />
          </Box>
        </Box>
      </Box>
    </Box>
  );


};

export default AnalisisResultadosGenerales;
