import { jsPDF } from 'jspdf';

interface DesignResult {
  boxType: string;
  efficiency: number;
  riskLevel: string;
  justification: string;
}

export function generatePDF(result: DesignResult) {
  const doc = new jsPDF();

  // Título
  doc.setFontSize(18);
  doc.text('Informe Técnico - BOXLAB', 20, 20);

  // Datos principales
  doc.setFontSize(12);
  doc.text(`Tipo de caja: ${result.boxType}`, 20, 40);
  doc.text(`Eficiencia: ${(result.efficiency * 100).toFixed(1)}%`, 20, 50);
  doc.text(`Nivel de riesgo: ${result.riskLevel}`, 20, 60);

  // Justificación técnica
  doc.text('Justificación:', 20, 80);
  doc.text(result.justification, 20, 90, { maxWidth: 170 });

  // Gráfica placeholder (se puede integrar con canvas/Three.js)
  doc.text('Gráfica de respuesta en frecuencia:', 20, 120);
  doc.rect(20, 130, 170, 60); // espacio reservado para gráfica
  const canvas = document.getElementById('reponseGraph') as HTMLCanvasElement;
  if (canvas) {
    const imgData = canvas.toDataURL('imagen/png');
    doc.addImage(imgData, 'PNG', 20, 120, 170, 80);
  }

  // Guardar archivo
  doc.save('boxlab-report.pdf');
}
export async function generatePDFWith3D() {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text('Informe Técnico - BOXLAB', 20, 20);

  // Capturar canvas de Three.js
  const canvas = document.querySelector(
    '#threeCanvas canvas'
  ) as HTMLCanvasElement;
  if (canvas) {
    const imgData = canvas.toDataURL('image/png');
    doc.addImage(imgData, 'PNG', 20, 40, 170, 120);
  }

  doc.save('boxlab-3d-report.pdf');
}
