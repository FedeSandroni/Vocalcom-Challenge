import { WordSearchResponse } from "./word-search";
import { WordSearchState } from "./word-search-state";

export type ApiError = {
  message?: string;
  code?: number;
};

export type ApiResult<T> = {
  success?: boolean;
  data?: T;
  error?: ApiError;
};

export type ActionResult =
  | { ok: true; data: WordSearchState["result"] }
  | { ok: false; message: string };

export type SearchWordsResult =
  | { ok: true; data: WordSearchResponse }
  | { ok: false; message: string };

export type ApiWordSearchResponse = {
  top: Array<{
    word: string;
    count: number;
    matches: Array<{
      row: number;
      col: number;
      dir: "H" | "V";
      length: number;
    }>;
  }>;
  meta : {
    rows: number;
    cols: number;
    distinctWords: number;
  };
};
