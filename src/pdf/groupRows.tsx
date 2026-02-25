import type { PdfTextItem } from './extractText';

export type PdfRow = {
  y: number;
  items: PdfTextItem[];
};

const Y_TOLERANCE = 4; // tweak if needed

export function groupRows(items: PdfTextItem[]): PdfRow[] {
  const sorted = [...items].sort((a, b) => b.y - a.y);

  const rows: PdfRow[] = [];

  for (const item of sorted) {
    let row = rows.find(r => Math.abs(r.y - item.y) < Y_TOLERANCE);

    if (!row) {
      row = { y: item.y, items: [] };
      rows.push(row);
    }

    row.items.push(item);
  }

  // sort left → right inside each row
  rows.forEach(r =>
    r.items.sort((a, b) => a.x - b.x)
  );

  return rows;
}