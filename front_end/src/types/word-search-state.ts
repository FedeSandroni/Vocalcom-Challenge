import type { MatrixCellKey, WordSearchResponse } from "@/types";

export type WordSearchState = {
  wordsText: string;
  matrixText: string;
  isLoading: boolean;
  errorMessage: string | null;
  result: WordSearchResponse | null;
  selectedWord: string | null;
  selectedMatchIndex: number;
  highlightedCells: ReadonlySet<MatrixCellKey> | null;
};
