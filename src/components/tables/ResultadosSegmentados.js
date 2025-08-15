import React, { useState } from "react";
import { Card, CardContent, Typography, Button, Collapse, Box } from "@mui/material";
import { Pie, Bar } from "react-chartjs-2";

// Importar los generadores de datos de gráficas
import segmentacionGeneralPieChartData from '../../components/graph/segmentacionGeneralPieChartData';
import SegmetacionChartData from '../../components/graph/segmentacionChartData';

const ResultadosSegmentados = ({ resultados }) => {
  const [showChart, setShowChart] = useState({});
  const [showRecommendations, setShowRecommendations] = useState({});

  const toggleChartVisibility = (segmentacion, valor, dimension) => {
    const key = `${segmentacion}-${valor}-${dimension}`;
    setShowChart(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleRecommendationsVisibility = (segmentacion, valor, dimension) => {
    const key = `${segmentacion}-${valor}-${dimension}`;
    setShowRecommendations(prev => ({ ...prev, [key]: !prev[key] }));
  };

  if (!resultados || Object.keys(resultados).length === 0) {
    return <Typography>No hay resultados disponibles</Typography>;
  }

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Resultados Segmentados</Typography>

      {Object.entries(resultados.frecuencias_dimensiones || {}).map(([dimensionRaw, datos]) => {
        const dimension = dimensionRaw.trim(); // Normalizar nombres con espacios

        return (
          <Card key={dimension} sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h5">{dimension}</Typography>

              {/* Gráfica general */}
              <Button
                variant="contained"
                sx={{ mb: 1 }}
                onClick={() => toggleChartVisibility("general", "general", dimension)}
              >
                {showChart[`general-general-${dimension}`] ? "Ocultar" : "Ver"} Gráfica General
              </Button>

              <Collapse in={showChart[`general-general-${dimension}`]} timeout="auto" unmountOnExit>
                {segmentacionGeneralPieChartData("general", dimension) && (
                  <Box sx={{ mt: 2 }}>
                    <Pie
                      data={segmentacionGeneralPieChartData("general", dimension)}
                      options={{
                        responsive: true,
                        plugins: { title: { display: true, text: `Distribución de Niveles de Riesgo (${dimension})` } },
                      }}
                    />
                  </Box>
                )}
              </Collapse>

              {/* Tabla de la dimensión */}
              <Box sx={{ overflowX: "auto", mt: 2 }}>
                <table className="dimension-table">
                  <thead>
                    <tr>
                      <th>Dimensión</th>
                      <th>Sí</th>
                      <th>No</th>
                      <th>% Sí</th>
                      <th>% No</th>
                      <th>Siempre</th>
                      <th>Casi Siempre</th>
                      <th>Algunas Veces</th>
                      <th>Casi Nunca</th>
                      <th>Nunca</th>
                      <th>% Siempre</th>
                      <th>% Casi Siempre</th>
                      <th>% Algunas Veces</th>
                      <th>% Casi Nunca</th>
                      <th>% Nunca</th>
                      <th>Nivel de Riesgo</th>
                      <th>Gráfica</th>
                      <th>Recomendaciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{dimension}</td>
                      <td>{datos.Escala?.includes("Sí/No") ? datos.Frecuencia?.Sí || "-" : "-"}</td>
                      <td>{datos.Escala?.includes("Sí/No") ? datos.Frecuencia?.No || "-" : "-"}</td>
                      <td>{datos.Escala?.includes("Sí/No") && datos.Porcentaje?.Sí ? `${datos.Porcentaje.Sí.toFixed(1)}%` : "-"}</td>
                      <td>{datos.Escala?.includes("Sí/No") && datos.Porcentaje?.No ? `${datos.Porcentaje.No.toFixed(1)}%` : "-"}</td>
                      <td>{!datos.Escala?.includes("Sí/No") ? datos.Frecuencia?.Siempre || "-" : "-"}</td>
                      <td>{!datos.Escala?.includes("Sí/No") ? datos.Frecuencia?.["Casi Siempre"] || "-" : "-"}</td>
                      <td>{!datos.Escala?.includes("Sí/No") ? datos.Frecuencia?.["Algunas Veces"] || "-" : "-"}</td>
                      <td>{!datos.Escala?.includes("Sí/No") ? datos.Frecuencia?.["Casi Nunca"] || "-" : "-"}</td>
                      <td>{!datos.Escala?.includes("Sí/No") ? datos.Frecuencia?.Nunca || "-" : "-"}</td>
                      <td>{!datos.Escala?.includes("Sí/No") && datos.Porcentaje?.Siempre ? `${datos.Porcentaje.Siempre.toFixed(1)}%` : "-"}</td>
                      <td>{!datos.Escala?.includes("Sí/No") && datos.Porcentaje?.["Casi Siempre"] ? `${datos.Porcentaje["Casi Siempre"].toFixed(1)}%` : "-"}</td>
                      <td>{!datos.Escala?.includes("Sí/No") && datos.Porcentaje?.["Algunas Veces"] ? `${datos.Porcentaje["Algunas Veces"].toFixed(1)}%` : "-"}</td>
                      <td>{!datos.Escala?.includes("Sí/No") && datos.Porcentaje?.["Casi Nunca"] ? `${datos.Porcentaje["Casi Nunca"].toFixed(1)}%` : "-"}</td>
                      <td>{!datos.Escala?.includes("Sí/No") && datos.Porcentaje?.Nunca ? `${datos.Porcentaje.Nunca.toFixed(1)}%` : "-"}</td>
                      <td>{datos.Nivel_riesgo || "Sin datos"}</td>
                      <td>
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => toggleChartVisibility("detalle", "detalle", dimension)}
                        >
                          {showChart[`detalle-detalle-${dimension}`] ? "Ocultar" : "Ver"} Gráfica
                        </Button>
                        <Collapse in={showChart[`detalle-detalle-${dimension}`]} timeout="auto" unmountOnExit>
                          {SegmetacionChartData("detalle", "detalle", dimension) && (
                            <Box sx={{ mt: 1 }}>
                              <Bar
                                data={SegmetacionChartData("detalle", "detalle", dimension)}
                                options={{
                                  responsive: true,
                                  plugins: { title: { display: true, text: `${dimension}` } },
                                }}
                              />
                            </Box>
                          )}
                        </Collapse>
                      </td>
                      <td>
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => toggleRecommendationsVisibility("recomendaciones", "recomendaciones", dimension)}
                        >
                          {showRecommendations[`recomendaciones-recomendaciones-${dimension}`] ? "Ocultar" : "Ver"} Recomendaciones
                        </Button>
                        <Collapse in={showRecommendations[`recomendaciones-recomendaciones-${dimension}`]} timeout="auto" unmountOnExit>
                          <Box sx={{ mt: 1 }}>{datos.Recomendaciones || "No disponibles"}</Box>
                        </Collapse>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </Box>
            </CardContent>
          </Card>
        );
      })}
    </Box>
  );
};

export default ResultadosSegmentados;
