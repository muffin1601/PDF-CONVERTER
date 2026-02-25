import type { PdfRow } from './groupRows';
import type { Grid } from '../spreadsheet/gridModel';

const X_TOLERANCE = 10;

export function buildGrid(
  rows: PdfRow[],
  columns: number[]
): Grid {
  return rows.map((row, r) =>
    columns.map((colX, c) => {
      const cellItem = row.items.find(
        item => Math.abs(item.x - colX) < X_TOLERANCE
      );

      return {
        id: `${String.fromCharCode(65 + c)}${r + 1}`,
        originalText: cellItem?.text ?? ''
      };
    })
  );
}