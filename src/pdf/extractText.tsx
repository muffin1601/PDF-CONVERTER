import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf';
import pdfWorker from 'pdfjs-dist/legacy/build/pdf.worker?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

export type PdfTextItem = {
  page: number;
  text: string;
  x: number;
  y: number;
};

export async function extractPdfText(file: File): Promise<PdfTextItem[]> {
  const buffer = await file.arrayBuffer();

  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;

  const items: PdfTextItem[] = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();

    content.items.forEach((item: any) => {
      if (!item.str) return;

      const [ , , , , x, y ] = item.transform;

      items.push({
        page: pageNum,
        text: item.str,
        x,
        y
      });
    });
  }

  return items;
}