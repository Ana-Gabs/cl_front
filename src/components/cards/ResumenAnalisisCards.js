import React from 'react';
import { Box, Typography, Paper, Grid } from '@mui/material';

const InfoCard = ({ title, value }) => (
  <Paper
    elevation={0}
    sx={{
      backgroundColor: 'transparent',
      border: '1px solid #ccc',
      borderRadius: 2,
      padding: 2,
      textAlign: 'center',
      height: 120,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    }}
  >
    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1, color: '#555' }}>
      {title}
    </Typography>
    <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#000' }}>
      {value}
    </Typography>
  </Paper>
);

const ResumenAnalisis = ({ analisis }) => {
  if (!analisis) return null;

  const totalTrabajadores = analisis.tamano_muestra?.total_trabajadores ?? 'N/A';
  const calificacionFinal = analisis.resultados_generales?.calificacion_final || {};
  const [nivel] = Object.keys(calificacionFinal).length > 0 ? Object.keys(calificacionFinal) : ['Sin datos'];;
  const puntajeGlobal = analisis.resultados_generales?.cfinal ?? 'N/A';
  const dimensionesEvaluadas = analisis.resultados_generales?.porcentajes_dominios
    ? Object.keys(analisis.resultados_generales.porcentajes_dominios).length
    : 'N/A';

  return (
<Box sx={{ flexGrow: 1, padding: 2 }}>
  <Grid
    container
    spacing={2}
    justifyContent="center"  
    alignItems="center"      
  >
    <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex', justifyContent: 'center' }}>
      <InfoCard title="Total de Trabajadores" 
      value={<Box sx={{ fontWeight: 'bold' }}>{totalTrabajadores}</Box>}
      />
    </Grid>
    <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex', justifyContent: 'center' }}>
      <InfoCard
        title="Nivel de Riesgo"
        value={<Box sx={{ fontWeight: 'bold' }}>{nivel}</Box>}
      />
    </Grid>
    <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex', justifyContent: 'center' }}>
      <InfoCard
        title="Puntaje Global"
        value={puntajeGlobal.toFixed ? puntajeGlobal.toFixed(2) : puntajeGlobal}
      />
    </Grid>
    <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex', justifyContent: 'center' }}>
      <InfoCard title="Dimensiones Evaluadas" value={dimensionesEvaluadas} />
    </Grid>
  </Grid>
</Box>

  );
};

export default ResumenAnalisis;
