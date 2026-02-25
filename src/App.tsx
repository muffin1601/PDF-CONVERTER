import { useState } from 'react';
import { extractPdfText } from './pdf/extractText';
import { groupRows } from './pdf/groupRows';
import { detectColumns } from './pdf/groupColumns';
import { buildGrid } from './pdf/buildGrid';
import { computeGrid } from './spreadsheet/formulas';
import type { Grid } from './spreadsheet/gridModel';

export default function App() {
  const [grid, setGrid] = useState<Grid>([]);

  async function handleUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;

    const items = await extractPdfText(file);
    const rows = groupRows(items);
    const columns = detectColumns(rows);
    const grid = buildGrid(rows, columns);

    setGrid(grid);
  }

  function applyFormulas() {
    setGrid(computeGrid(grid));
  }

  function updateFormula(r: number, c: number, formula: string) {
    setGrid(prev => {
      const next = prev.map(row => row.map(cell => ({ ...cell })));
      next[r][c].formula = formula;
      return next;
    });
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>PDF Formula Editor</h2>

      <input type="file" accept="application/pdf" onChange={handleUpload} />

      {grid.length > 0 && (
        <>
          <table border={1} cellPadding={4}>
            <tbody>
              {grid.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={cell.id}>
                      <div>
                        {cell.computedText ?? cell.originalText}
                      </div>
                      <input
                        placeholder="=A2-B2"
                        value={cell.formula ?? ''}
                        onChange={e =>
                          updateFormula(r, c, e.target.value)
                        }
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <button onClick={applyFormulas}>
            Apply formulas
          </button>
        </>
      )}
    </div>
  );
}