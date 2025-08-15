import jsPDF from 'jspdf';

export const exportCuestionarioToPDF = async (cuestionarioId, nombreCuestionario, nomEmpresa) => {
  try {
    // Obtener detalles del cuestionario
    const cuestionarioResponse = await fetch('http://localhost:3005/api/cuestionarios/get', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: cuestionarioId }),
    });
    if (!cuestionarioResponse.ok) {
      throw new Error('Error al obtener el cuestionario');
    }
    const cuestionario = await cuestionarioResponse.json();

    // Obtener secciones con reactivos, dimensiones y escalas
    const seccionesResponse = await fetch('http://localhost:3005/api/secciones/por-cuestionario', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cuestionarioId }),
    });
    if (!seccionesResponse.ok) {
      throw new Error('Error al obtener las secciones');
    }
    const secciones = await seccionesResponse.json();

    // Crear el PDF
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // Configurar márgenes
    const marginLeft = 15;
    const marginRight = 15;
    const pageHeight = 297;
    let y = 20;

    // Función para agregar encabezado en cada página
    const addHeader = () => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text(`Cuestionario: ${nombreCuestionario}`, marginLeft, 10);
      if (nomEmpresa) {
        doc.text(`Empresa: ${nomEmpresa}`, 210 - marginRight - doc.getTextWidth(`Empresa: ${nomEmpresa}`), 10);
      }
      doc.setLineWidth(0.5);
      doc.line(marginLeft, 15, 210 - marginRight, 15); // Línea separadora
    };

    // Función para agregar pie de página
    const addFooter = () => {
      const pageCount = doc.internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.text(`Generado el: ${new Date().toLocaleDateString()}`, marginLeft, pageHeight - 10);
        doc.text(`Página ${i} de ${pageCount}`, 210 - marginRight - 20, pageHeight - 10);
      }
    };

    // Portada
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('Cuestionario', 105, y, { align: 'center' });
    y += 10;
    doc.setFontSize(16);
    doc.text(nombreCuestionario, 105, y, { align: 'center', maxWidth: 180 });
    y += 15;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.text(`Tipo: ${cuestionario.tipo}`, 105, y, { align: 'center' });
    y += 10;
    doc.text(`Fecha de Creación: ${new Date(cuestionario.fechaCreacion).toLocaleDateString()}`, 105, y, { align: 'center' });
    y += 10;
    if (nomEmpresa) {
      doc.text(`Empresa: ${nomEmpresa}`, 105, y, { align: 'center' });
    }

    // Agregar nueva página para el contenido
    doc.addPage();
    y = 20;
    addHeader();

    // Secciones
    secciones.forEach((seccion, index) => {
      if (y > pageHeight - 30) {
        doc.addPage();
        y = 20;
        addHeader();
      }

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text(`Sección ${seccion.numero}: ${seccion.titulo}`, marginLeft, y, { maxWidth: 180 });
      y += 10;

      // Línea separadora después del título de la sección
      doc.setLineWidth(0.2);
      doc.line(marginLeft, y, 210 - marginRight, y);
      y += 5;

      // Reactivos
      seccion.reactivos.forEach((reactivo, rIndex) => {
        if (y > pageHeight - 30) {
          doc.addPage();
          y = 20;
          addHeader();
        }

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(12);
        const reactivoText = `${rIndex + 1}. ${reactivo.texto}`;
        const textDimensions = doc.getTextDimensions(reactivoText, { maxWidth: 180 });
        doc.text(reactivoText, marginLeft + 5, y, { maxWidth: 180 });
        y += textDimensions.h + 5;

        // Dimensión
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(10);
        doc.text(`Dimensión: ${reactivo.dimension.nombre}`, marginLeft + 10, y);
        y += 7;

        // Escala o pregunta abierta
        if (!reactivo.esAbierta && reactivo.escala) {
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(10);
          doc.text(`Escala: ${reactivo.escala.nombre}`, marginLeft + 10, y);
          y += 7;
          doc.setFont('helvetica', 'normal');
          reactivo.escala.valores.forEach((valor, vIndex) => {
            if (y > pageHeight - 30) {
              doc.addPage();
              y = 20;
              addHeader();
            }
            doc.text(`• ${valor} (${reactivo.escala.puntos[vIndex]})`, marginLeft + 15, y);
            y += 6;
          });
        } else {
          doc.setFont('helvetica', 'italic');
          doc.text('Pregunta abierta', marginLeft + 10, y);
          y += 7;
        }
        y += 5;
      });
      y += 10;
    });

    // Agregar pie de página
    addFooter();

    // Guardar el PDF
    doc.save(`${nombreCuestionario}.pdf`);
  } catch (error) {
    alert('Error al generar el PDF: ' + error.message);
  }
};