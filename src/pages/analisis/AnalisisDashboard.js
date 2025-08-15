import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Constants from '../../constants';

const AnalisisDashboard = () => {
  const [cuestionarios, setCuestionarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchCuestionarios = async () => {
    try {
      const response = await fetch(`${Constants.addressAnalisis}${Constants.analisisCuestionarios}`);
      const data = await response.json();
      console.log('Respuesta de cuestrionarios :', data); 
      if (!response.ok) throw new Error(data.message || 'Error al cargar cuestionarios');
      setCuestionarios(data);
      setError(null);
    } catch (err) {
      console.error('Error en fetchCuestionarios:', err);
      setError(err.message);
      setCuestionarios([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCuestionarios();
  }, []);

  const verAnalisis = (cuestionarioId) => {
    navigate('/AnalisisCuestionario', {
      state: { cuestionarioId }
    });
  };

  return (
    <>
      <Header />
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2>Cuestionarios Registrados</h2>
        </div>

        {loading ? (
          <p>Cargando...</p>
        ) : error ? (
          <p className="text-danger">{error}</p>
        ) : cuestionarios.length === 0 ? (
          <p>No se encontraron cuestionarios.</p>
        ) : (
          <table className="clientes-table">
            <thead>
              <tr>
                <th>Cuestionario</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {cuestionarios.map(cuestionario => (
                <tr key={cuestionario}>
                  <td>{cuestionario}</td>
                  <td>
                    <button className="btn-primary" onClick={() => verAnalisis(cuestionario)}>
                      Ver Análisis Completo
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <Footer />
    </>
  );
};

export default AnalisisDashboard;