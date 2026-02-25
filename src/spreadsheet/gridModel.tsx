export type Cell = {
  id: string;
  originalText: string;
  formula?: string;
  computedText?: string;
};

export type Grid = Cell[][];

export function createGrid(rows: number, cols: number): Grid {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => ({
      id: `${String.fromCharCode(65 + c)}${r + 1}`,
      originalText: ''
    }))
  );
}