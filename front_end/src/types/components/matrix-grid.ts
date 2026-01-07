export type MatrixCellKey = `${number}:${number}`;

export type MatrixCellClickPayload = {
  row: number;
  col: number;
  char: string;
};

export type MatrixGridProps = {
  matrix: string[];
  highlightedCells?: ReadonlySet<MatrixCellKey>;
  className?: string;
  cellClassName?: string;
  onCellClick?: (payload: MatrixCellClickPayload) => void;
};
