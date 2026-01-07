"use client";

import { useCallback, useMemo, useState } from "react";
import type { WordSearchState } from "@/types";
import {
  buildHighlightedCells,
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
  selectedWord: null,
  selectedMatchIndex: 0,
  highlightedCells: null,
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

  const buildSelection = useCallback(
    (
      result: WordSearchState["result"],
      word: string | null,
      matchIndex: number
    ) => {
      if (!result || !word) {
        return {
          selectedWord: null,
          selectedMatchIndex: 0,
          highlightedCells: null,
        };
      }

      const selectedItem = result.top.find((item) => item.word === word);
      if (!selectedItem || selectedItem.matches.length === 0) {
        return {
          selectedWord: word,
          selectedMatchIndex: 0,
          highlightedCells: null,
        };
      }

      const safeIndex =
        matchIndex >= 0 && matchIndex < selectedItem.matches.length
          ? matchIndex
          : 0;

      return {
        selectedWord: word,
        selectedMatchIndex: safeIndex,
        highlightedCells: buildHighlightedCells(
          selectedItem.matches[safeIndex]
        ),
      };
    },
    []
  );

  const handleSelectWord = useCallback(
    (payload: { word: string }) => {
      setState((prev) => ({
        ...prev,
        ...buildSelection(prev.result, payload.word, 0),
      }));
    },
    [buildSelection]
  );

  const handleSelectMatch = useCallback(
    (payload: { word: string; matchIndex: number }) => {
      setState((prev) => ({
        ...prev,
        ...buildSelection(prev.result, payload.word, payload.matchIndex),
      }));
    },
    [buildSelection]
  );

  const handleSearch = useCallback(async () => {
    if (words.length === 0) {
      setState((prev) => ({
        ...prev,
        errorMessage: "Add at least one word.",
        result: null,
        ...buildSelection(null, null, 0),
      }));
      return;
    }

    if (matrixValidation.isValid === false) {
      setState((prev) => ({
        ...prev,
        errorMessage: matrixValidation.message,
        result: null,
        ...buildSelection(null, null, 0),
      }));
      return;
    }

    const requestBody = buildWordSearchRequest(matrix, words);

    setState((prev) => ({ ...prev, isLoading: true, errorMessage: null }));

    try {
      const actionResult = await searchWords(requestBody);
      console.log(actionResult);
      if (actionResult.ok === false) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          errorMessage: actionResult.message,
          result: null,
          ...buildSelection(null, null, 0),
        }));
        return;
      }

      const extractedResponse = actionResult.data;
      const firstWord =
        extractedResponse.top.length > 0 ? extractedResponse.top[0].word : null;

      setState((prev) => ({
        ...prev,
        isLoading: false,
        errorMessage: null,
        result: extractedResponse,
        ...buildSelection(extractedResponse, firstWord, 0),
      }));
    } catch {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        errorMessage: "API is unreachable or a network error occurred.",
        result: null,
        ...buildSelection(null, null, 0),
      }));
    }
  }, [
    buildSelection,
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
    handleSelectWord,
    handleSelectMatch,
    handleSearch,
  };
}
