import type { MatrixCellKey } from "@/types/components/matrix-grid";
import type { WordSearchResponse } from "@/types/word-search";

export type WordSearchState = {
  wordsText: string;
  matrixText: string;
  topText: string;
  isLoading: boolean;
  errorMessage: string | null;
  result: WordSearchResponse | null;
  selectedWord: string | null;
  selectedMatchIndex: number;
  highlightedCells: ReadonlySet<MatrixCellKey> | null;
};
