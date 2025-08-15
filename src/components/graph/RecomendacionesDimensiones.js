import React from 'react';
import { Box, Typography, Card, CardContent, Grid, Divider } from '@mui/material';

const colorMap = {
  Nulo: '#4caf50',
  Bajo: '#ffeb3b',
  Medio: '#ff9800',
  Alto: '#f44336',
  'Muy alto': '#b71c1c',
};

const RecomendacionesDimensiones = ({ analisis }) => {
  //console.log('RecomendacionesDimensiones analisis:', analisis); 

  if (!analisis || typeof analisis !== 'object' || Object.keys(analisis).length === 0) {
    return <Typography variant="h6" align="center">No hay recomendaciones para mostrar.</Typography>;
  }

  return (
    <Box sx={{ p: 3, mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center" sx={{ mb: 4, fontWeight: 'bold' }}>
        Recomendaciones por Dimensión
      </Typography>
      <Grid container spacing={3}>
        {Object.entries(analisis).map(([dimension, data], idx) => {
          // Verificar que data tenga las propiedades esperadas
          if (!data || !data.NivelRiesgo || !data.PuntajeTotalPromedio || !data.PuntajeNormalizado) {
            //console.warn(`Datos incompletos para la dimensión: ${dimension}`, data);
            return null;
          }
          const color = colorMap[data.NivelRiesgo] || '#ccc';
          return (
            <Grid item xs={12} sm={6} md={4} key={idx}>
              <Card elevation={4} sx={{ borderRadius: 3, minHeight: 300 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    {dimension.trim()}
                  </Typography>
                  <Box
                    sx={{
                      backgroundColor: color,
                      borderRadius: 1,
                      p: 1,
                      mb: 2,
                      color: '#fff',
                      fontWeight: 'bold',
                      textAlign: 'center',
                    }}
                  >
                    Nivel de Riesgo: {data.NivelRiesgo}
                  </Box>
                  <Typography variant="body1" gutterBottom>
                    <b>Puntaje Total Promedio:</b> {data.PuntajeTotalPromedio.toFixed(2)}
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    <b>Puntaje Normalizado:</b> {data.PuntajeNormalizado.toFixed(2)}
                  </Typography>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    Recomendación General:
                  </Typography>
                  <Typography variant="body2" gutterBottom sx={{ whiteSpace: 'pre-line' }}>
                    {data.RecomendacionGeneral || 'No disponible'}
                  </Typography>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom sx={{ mt: 2 }}>
                    Recomendación Personalizada:
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ whiteSpace: 'pre-line', fontFamily: 'monospace', fontSize: 13 }}
                  >
                    {data.RecomendacionPersonalizada || 'No disponible'}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default RecomendacionesDimensiones;