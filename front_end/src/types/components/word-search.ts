import type { MatrixCellKey } from "@/types";

export type WordSearchHeaderProps = {
  onSearch: () => void;
  canSearch: boolean;
  isSearching: boolean;
  wordsCount: number;
  matrixLabel: string;
  metaLabel: string | null;
};

export type WordSearchInputPanelProps = {
  wordsValue: string;
  matrixValue: string;
  onWordsChange: (nextValue: string) => void;
  onMatrixChange: (nextValue: string) => void;
  matrixHelperText: string;
  matrixErrorText: string | null;
};

export type WordSearchMatrixPreviewProps = {
  matrix: string[];
  highlightedCells?: ReadonlySet<MatrixCellKey>;
  matrixSizeLabel: string;
};

export type WordSearchStatusProps = {
  errorMessage: string | null;
};
