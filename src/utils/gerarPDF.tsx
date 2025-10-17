import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { saveAs } from 'file-saver';
import type { FormData } from '../components/forms';

export async function gerarPDF(data: FormData) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 842]); // A4

  const { width, height } = page.getSize();
  const margin = 50;
  let cursorY = height - margin;

  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const titleFontSize = 18;
  const labelFontSize = 12;
  const textFontSize = 11;

  // Título
  page.drawText('Prontuário de Evolução Psicológica', {
    x: margin,
    y: cursorY,
    size: titleFontSize,
    font,
    color: rgb(0, 0, 0),
  });

  cursorY -= 2 * titleFontSize;

  // Função auxiliar para desenhar campos
  const drawField = (label: string, text: string) => {
    page.drawText(label, {
      x: margin,
      y: cursorY,
      size: labelFontSize,
      font,
      color: rgb(0, 0, 0),
    });
    cursorY -= labelFontSize + 5;

    page.drawText(text, {
      x: margin,
      y: cursorY,
      size: textFontSize,
      font,
      color: rgb(0.2, 0.2, 0.2),
      maxWidth: width - 2 * margin,
      lineHeight: 14,
    });
    cursorY -= textFontSize * 3;
  };

  drawField('Paciente:', data.paciente);
  drawField('CPF:', data.cpf);
  drawField('Data:', data.data);
  drawField('Temas abordados:', data.temas);
  drawField('Técnicas e intervenções utilizadas:', data.tecnicas);
  drawField('Plano de ação:', data.planoAcao);
  drawField('Planejado para a sessão seguinte:', data.proximaSessao);

  const pdfBytes = await pdfDoc.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  saveAs(blob, 'prontuario_evolucao_psicologica.pdf');
}