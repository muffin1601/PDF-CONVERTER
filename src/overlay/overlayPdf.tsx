import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import type { Cell } from '../spreadsheet/gridModel';

export async function overlayPdf(
  originalPdf: ArrayBuffer,
  overlays: {
    page: number;
    x: number;
    y: number;
    cell: Cell;
  }[]
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.load(originalPdf);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  overlays.forEach(({ page, x, y, cell }) => {
    if (!cell.computedText) return;

    const pdfPage = pdfDoc.getPage(page - 1);
    pdfPage.drawText(cell.computedText, {
      x,
      y,
      size: 9,
      font,
      color: rgb(0, 0, 0)
    });
  });

  return pdfDoc.save();
}