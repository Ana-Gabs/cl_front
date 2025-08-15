import React from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Container,
} from '@mui/material';

const FrecuenciaPorItem = ({ analisis }) => {
  if (!analisis || typeof analisis !== 'object') {
    return <Typography>No hay datos para mostrar</Typography>;
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom align="center" sx={{ mb: 4 }}>
        Frecuencia por Ítem
      </Typography>

      {Object.entries(analisis).map(([item, respuestas], idx) => {
        const totalFrecuencia = Object.values(respuestas).reduce(
          (acc, curr) => acc + (curr.Frecuencia || 0),
          0
        );

        return (
          <Paper
            key={idx}
            elevation={3}
            sx={{ mb: 4, p: 3, borderRadius: 2, backgroundColor: '#fafafa' }}
          >
            <Typography variant="h6" gutterBottom>
              {item}
            </Typography>
            <TableContainer>
              <Table size="small" aria-label={`Frecuencia de respuestas para ${item}`}>
                <TableHead>
                  <TableRow>
                    <TableCell><b>Respuesta</b></TableCell>
                    <TableCell align="right"><b>Frecuencia</b></TableCell>
                    <TableCell align="right"><b>Porcentaje</b></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {Object.entries(respuestas).map(([respuesta, valores], i) => {
                    const frecuencia = valores.Frecuencia || 0;
                    const porcentaje = totalFrecuencia
                      ? ((frecuencia / totalFrecuencia) * 100).toFixed(2)
                      : '0.00';
                    return (
                      <TableRow key={i}>
                        <TableCell component="th" scope="row">
                          {respuesta}
                        </TableCell>
                        <TableCell align="right">{frecuencia}</TableCell>
                        <TableCell align="right">{porcentaje}%</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        );
      })}
    </Container>
  );
};

export default FrecuenciaPorItem;
