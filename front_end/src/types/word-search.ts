export type WordSearchRequestT = {
  matrix: string[];
  words: string[];
  top?: number;
};

export type WordSearchMatchT = {
  row: number;
  col: number;
  dir: "H" | "V";
  length: number;
};

export type WordSearchTopItemT = {
  word: string;
  count: number;
  matches: WordSearchMatchT[];
};

export type WordSearchResponseT = {
  top: WordSearchTopItemT[];
  meta: {
    rows: number;
    cols: number;
    distinctWords: number;
  };
};
