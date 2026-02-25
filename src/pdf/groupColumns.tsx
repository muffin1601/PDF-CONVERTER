import type { PdfRow } from './groupRows';

const X_TOLERANCE = 10;

export function detectColumns(rows: PdfRow[]): number[] {
  if (rows.length === 0) return [];

  const header = rows[0].items;
  const columns: number[] = [];

  header.forEach(item => {
    const existing = columns.find(x => Math.abs(x - item.x) < X_TOLERANCE);
    if (!existing) columns.push(item.x);
  });

  return columns.sort((a, b) => a - b);
}