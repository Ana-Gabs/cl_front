import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Constants from '../../constants';
import AnalisisResultadosGenerales from '../../components/graph/AnalisisResultadosGenerales';
import ResumenAnalisisCards from '../../components/cards/ResumenAnalisisCards';
import PorcentajesPorDominios from '../../components/graph/PorcentajesPorDominios';
import FrecuenciaPorItem from '../../components/graph/FrecuenciaPorItem';
import RecomendacionesDimensiones from '../../components/graph/RecomendacionesDimensiones';
import SegmetacionChartData from '../../components/graph/segmentacionChartData';
import segmentacionGeneralPieChartData from '../../components/graph/segmentacionGeneralPieChartData';
import FrecuenciasPorDimension from '../../components/tables/FrecuenciasPorDimension';
import ResultadosSegmentados from '../../components/tables/ResultadosSegmentados';
//import FrecuenciasPorDimension from '../../components/tables/FrecuenciasPorDimension';

const AnalisisCuestionario = () => {
  const [analisis, setAnalisis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();
  const { cuestionarioId } = location.state || {};

  const fetchAnalisis = async () => {
    if (!cuestionarioId) {
      setError('No se proporcionó un ID de cuestionario');
      setLoading(false);
      return;
    }
    try {
      const response = await fetch(
        `${Constants.addressAnalisis}/analizar_cuestionario/${cuestionarioId}`
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Error al cargar análisis');
      setAnalisis(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      setAnalisis(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalisis();
  }, [cuestionarioId]);

  return (
    <>
      <Header />
      {loading ? (
        <p>Cargando...</p>
      ) : error ? (
        <p className="text-danger">{error}</p>
      ) : !analisis ? (
        <p>No se encontraron datos para el análisis.</p>
      ) : (
        <>
          <AnalisisResultadosGenerales analisis={analisis} />,
          <ResumenAnalisisCards analisis={analisis} />,
          <RecomendacionesDimensiones analisis={analisis.resultados_generales.recomendaciones} />
          <PorcentajesPorDominios analisis={analisis.resultados_generales.cdom} />,
          <FrecuenciaPorItem analisis={analisis.resultados_generales.frecuencias_items} />,
          <FrecuenciasPorDimension resultados={analisis.resultados_generales} />,
          {/*<ResultadosSegmentados resultados={analisis.resultados_generales} />,*/},
          {/*<SegmetacionChartData analisis={analisis.resultados_generales} />,*/},
          {/*<SegmetacionChartData analisis={analisis} />,*/},
        </>
      )}

      <Footer />
    </>
  );
};

export default AnalisisCuestionario;
