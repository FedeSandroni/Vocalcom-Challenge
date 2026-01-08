import type { WordSearchResponse, ApiWordSearchResponse } from "@/types";

export const mapApiResponse = (
  response: ApiWordSearchResponse
): WordSearchResponse => ({
  top: response.top.map((item) => ({
    word: item.word,
    count: item.count,
    matches: item.matches.map((match) => ({
      row: match.row,
      col: match.col,
      dir: match.dir,
      length: match.length,
    })),
  })),
  meta: {
    rows: response.meta.rows,
    cols: response.meta.cols,
    distinctWords: response.meta.distinctWords,
  },
});
