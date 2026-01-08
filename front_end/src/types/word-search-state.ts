import type { WordSearchMatch, WordSearchResponse } from "@/types";

export type WordSearchState = {
  wordsText: string;
  matrixText: string;
  isLoading: boolean;
  errorMessage: string | null;
  result: WordSearchResponse | null;
  highlightedMatches: WordSearchMatch[] | null;
};
