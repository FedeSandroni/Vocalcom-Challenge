import type { WordSearchMatch } from "@/types";

export type WordSearchHeaderProps = {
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
  highlightedMatches?: WordSearchMatch[];
  matrixSizeLabel: string;
};

export type WordSearchStatusProps = {
  errorMessage: string | null;
};
