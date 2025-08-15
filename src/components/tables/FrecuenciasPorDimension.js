import React, { useState } from "react";
import {
  Container,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Button,
  Collapse,
  Box
} from "@mui/material";

const DimensionRow = ({ dimension, datos, tipoEscala, toggleRecommendations, showRecommendations }) => {
  const mostrarDato = (dato, esPorcentaje = false) =>
    dato != null ? (esPorcentaje ? `${dato.toFixed(1)}%` : dato) : '-';

  const clavesFrecuencia = tipoEscala === 'SiNo'
    ? ['Sí', 'No']
    : ['Siempre', 'Casi Siempre', 'Algunas Veces', 'Casi Nunca', 'Nunca'];

  return (
    <>
      <TableRow>
        <TableCell>{dimension}</TableCell>
        {clavesFrecuencia.map(clave => (
          <TableCell key={`f-${clave}`}>{mostrarDato(datos.Frecuencia?.[clave])}</TableCell>
        ))}
        {tipoEscala === 'Likert' &&
          clavesFrecuencia.map(clave => (
            <TableCell key={`p-${clave}`}>{mostrarDato(datos.Porcentaje?.[clave], true)}</TableCell>
          ))
        }
        <TableCell>{datos.Nivel_riesgo || 'Sin datos'}</TableCell>
        <TableCell>
          <Button
            variant="contained"
            size="small"
            onClick={() => toggleRecommendations(dimension)}
          >
            {showRecommendations[dimension] ? 'Ocultar' : 'Ver'} Recomendaciones
          </Button>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell colSpan={tipoEscala === 'SiNo' ? 7 : 13} style={{ paddingBottom: 0, paddingTop: 0 }}>
          <Collapse in={showRecommendations[dimension]} timeout="auto" unmountOnExit>
            <Box margin={1}>
              <Typography variant="body2">
                {datos.Recomendaciones || 'No disponibles'}
              </Typography>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
};

const FrecuenciasPorDimension = ({ resultados }) => {
  const [showRecommendations, setShowRecommendations] = useState({});

  const toggleRecommendations = (dimension) => {
    setShowRecommendations(prev => ({
      ...prev,
      [dimension]: !prev[dimension],
    }));
  };

  if (!resultados || !resultados.frecuencias_dimensiones) return null;

  const dimensiones = resultados.frecuencias_dimensiones;

  const renderTable = (tipoEscala, columnas, filterFn) => (
    <TableContainer component={Paper} sx={{ mb: 4 }}>
      <Table>
        <TableHead>
          <TableRow>
            {columnas.map((col, idx) => (
              <TableCell key={idx}>{col}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {Object.entries(dimensiones)
            .filter(filterFn)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([dimension, datos]) => (
              <DimensionRow
                key={dimension}
                dimension={dimension}
                datos={datos}
                tipoEscala={tipoEscala}
                toggleRecommendations={toggleRecommendations}
                showRecommendations={showRecommendations}
              />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h5" gutterBottom>
        Frecuencias por Dimensión
      </Typography>

      <Typography variant="h6" gutterBottom>
        Dimensiones con Escala Sí/No
      </Typography>
      {renderTable(
        'SiNo',
        ['Dimensión', 'Sí', 'No', '% Sí', '% No', 'Nivel de Riesgo', 'Recomendaciones'],
        ([_, datos]) => datos.Escala?.includes('Sí/No')
      )}

      <Typography variant="h6" gutterBottom>
        Dimensiones con Escala Likert
      </Typography>
      {renderTable(
        'Likert',
        ['Dimensión', 'Siempre', 'Casi Siempre', 'Algunas Veces', 'Casi Nunca', 'Nunca', '% Siempre', '% Casi Siempre', '% Algunas Veces', '% Casi Nunca', '% Nunca', 'Nivel de Riesgo', 'Recomendaciones'],
        ([dimension, datos]) => dimension !== 'Acontecimientos traumáticos' && datos.Nivel_riesgo !== 'Sin datos'
      )}
    </Container>
  );
};

export default FrecuenciasPorDimension;
