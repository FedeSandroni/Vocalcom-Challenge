"use client";

import { useCallback, useMemo, useState } from "react";
import type { WordSearchMatch, WordSearchState } from "@/types";
import {
  buildWordSearchRequest,
  parseMatrixRows,
  parseWordsDistinct,
  validateMatrix,
} from "@/utils";
import { searchWords } from "@/actions/search";

const initialState: WordSearchState = {
  wordsText: "",
  matrixText: "",
  isLoading: false,
  errorMessage: null,
  result: null,
  highlightedMatches: null,
};

export function useWordSearch() {
  const [state, setState] = useState<WordSearchState>(initialState);

  const words = useMemo(
    () => parseWordsDistinct(state.wordsText),
    [state.wordsText]
  );
  const matrix = useMemo(
    () => parseMatrixRows(state.matrixText),
    [state.matrixText]
  );
  const matrixValidation = useMemo(() => validateMatrix(matrix), [matrix]);

  const canSearch =
    words.length > 0 &&
    matrixValidation.isValid === true &&
    state.isLoading === false;

  const metaLabel =
    state.result && state.result.meta
      ? `${state.result.meta.rows}x${state.result.meta.cols} | ${state.result.meta.distinctWords} distinct word(s)`
      : null;

  const buildHighlights = useCallback(
    (result: WordSearchState["result"]) => {
      if (!result) return null;
      const highlighted: WordSearchMatch[] = [];

      result.top.forEach((item) => {
        item.matches.forEach((match) => {
          highlighted.push(match);
        });
      });

      return highlighted;
    },
    []
  );

  const handleSearch = useCallback(async () => {
    if (words.length === 0) {
      setState((prev) => ({
        ...prev,
        errorMessage: "Add at least one word.",
        result: null,
        highlightedMatches: null,
      }));
      return;
    }

    if (matrixValidation.isValid === false) {
      setState((prev) => ({
        ...prev,
        errorMessage: matrixValidation.message,
        result: null,
        highlightedMatches: null,
      }));
      return;
    }

    const requestBody = buildWordSearchRequest(matrix, words);

    setState((prev) => ({ ...prev, isLoading: true, errorMessage: null }));

    try {
      const actionResult = await searchWords(requestBody);
      if (actionResult.ok === false) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          errorMessage: actionResult.message,
          result: null,
          highlightedMatches: null,
        }));
        return;
      }

      const extractedResponse = actionResult.data;

      setState((prev) => ({
        ...prev,
        isLoading: false,
        errorMessage: null,
        result: extractedResponse,
        highlightedMatches: buildHighlights(extractedResponse),
      }));
    } catch {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        errorMessage: "API is unreachable or a network error occurred.",
        result: null,
        highlightedMatches: null,
      }));
    }
  }, [
    buildHighlights,
    matrix,
    matrixValidation.isValid,
    matrixValidation.message,
    words,
  ]);

  const setWordsText = useCallback((nextValue: string) => {
    setState((prev) => ({ ...prev, wordsText: nextValue }));
  }, []);

  const setMatrixText = useCallback((nextValue: string) => {
    setState((prev) => ({ ...prev, matrixText: nextValue }));
  }, []);

  return {
    state,
    words,
    matrix,
    matrixValidation,
    canSearch,
    metaLabel,
    setWordsText,
    setMatrixText,
    handleSearch,
  };
}
