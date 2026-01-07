"use client";

import { useCallback, useMemo, useState } from "react";
import type { WordSearchState } from "@/types";
import {
  buildHighlightedCells,
  buildWordSearchRequest,
  extractApiErrorMessage,
  extractWordSearchResponse,
  getRequestUrl,
  parseMatrixRows,
  parseTop,
  parseWordsDistinct,
  validateMatrix,
} from "@/utils";

const initialState: WordSearchState = {
  wordsText: "",
  matrixText: "",
  topText: "10",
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
  const topValidation = useMemo(() => parseTop(state.topText), [state.topText]);

  const canSearch =
    words.length > 0 &&
    matrixValidation.isValid === true &&
    topValidation.message === null &&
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

    if (topValidation.message) {
      setState((prev) => ({
        ...prev,
        errorMessage: null,
      }));
      return;
    }

    const requestBody = buildWordSearchRequest(
      matrix,
      words,
      topValidation.top
    );

    setState((prev) => ({ ...prev, isLoading: true, errorMessage: null }));

    try {
      const response = await fetch(getRequestUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });
      const payload = (await response.json()) as unknown;
      const extractedResponse = extractWordSearchResponse(payload);

      if (!response.ok) {
        const apiMessage = extractApiErrorMessage(payload);
        const fallbackMessage = `Request failed (${response.status}).`;
        setState((prev) => ({
          ...prev,
          isLoading: false,
          errorMessage: apiMessage ?? fallbackMessage,
          result: extractedResponse,
          ...buildSelection(null, null, 0),
        }));
        return;
      }

      if (!extractedResponse) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          errorMessage: "Unexpected response shape from the API.",
          result: null,
          ...buildSelection(null, null, 0),
        }));
        return;
      }

      const firstWord =
        extractedResponse.top.length > 0 ? extractedResponse.top[0].word : null;

      setState((prev) => ({
        ...prev,
        isLoading: false,
        errorMessage: null,
        result: extractedResponse,
        ...buildSelection(extractedResponse, firstWord, 0),
      }));
    } catch (error) {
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
    topValidation.message,
    topValidation.top,
    words,
  ]);

  const setWordsText = useCallback((nextValue: string) => {
    setState((prev) => ({ ...prev, wordsText: nextValue }));
  }, []);

  const setMatrixText = useCallback((nextValue: string) => {
    setState((prev) => ({ ...prev, matrixText: nextValue }));
  }, []);

  const setTopText = useCallback((nextValue: string) => {
    setState((prev) => ({ ...prev, topText: nextValue }));
  }, []);

  return {
    state,
    words,
    matrix,
    matrixValidation,
    topValidation,
    canSearch,
    metaLabel,
    setWordsText,
    setMatrixText,
    setTopText,
    handleSelectWord,
    handleSelectMatch,
    handleSearch,
  };
}
