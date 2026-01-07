export type WordSearchDirection = "H" | "V";

export type WordSearchRequest = {
  matrix: string[];
  words: string[];
  top?: number;
};

export type WordSearchMatch = {
  row: number;
  col: number;
  dir: WordSearchDirection;
  length: number;
};

export type WordSearchTopItem = {
  word: string;
  count: number;
  matches: WordSearchMatch[];
};

export type WordSearchResponse = {
  top: WordSearchTopItem[];
  meta: {
    rows: number;
    cols: number;
    distinctWords: number;
  };
};
