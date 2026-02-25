import { HyperFormula } from 'hyperformula';
import type { Grid } from './gridModel';

export function computeGrid(grid: Grid): Grid {
  const hf = HyperFormula.buildEmpty({
    licenseKey: 'gpl-v3'
  });

  // Build sheet data: formulas take priority, otherwise original text
  const sheetData = grid.map(row =>
    row.map(cell => cell.formula ?? cell.originalText)
  );

  const sheetName = hf.addSheet('Sheet1');
  const sheetId = hf.getSheetId(sheetName)!;
  hf.setSheetContent(sheetId, sheetData);

  return grid.map((row, r) =>
    row.map((cell, c) => {
      if (!cell.formula) return cell;

      const value = hf.getCellValue({
        sheet: sheetId,
        row: r,
        col: c
      });

      return {
        ...cell,
        computedText: String(value)
      };
    })
  );
}