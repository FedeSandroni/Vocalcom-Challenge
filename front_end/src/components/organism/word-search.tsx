"use client";

import * as React from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  Input,
  Separator,
} from "@/components/atoms";
import { MatrixGrid } from "@/components/molecules/matrix-grid";
import { MatrixInput } from "@/components/molecules/matrix-input";
import {
  ResultsList,
  type WordSearchMatch,
  type WordSearchTopItem,
} from "@/components/molecules/results-list";
import { WordsInput } from "@/components/molecules/words-input";
import { cn } from "@/lib/utils";

type CellKey = `${number}:${number}`;

type WordSearchRequest = {
  matrix: string[];
  words: string[];
  top?: number;
};

type WordSearchResponse = {
  top: WordSearchTopItem[];
  meta: {
    rows: number;
    cols: number;
    distinctWords: number;
  };
};

type ApiError = {
  message?: string;
  code?: number;
};

type ApiResult<T> = {
  success?: boolean;
  data?: T;
  error?: ApiError;
};

type State = {
  wordsText: string;
  matrixText: string;
  topText: string;
  isLoading: boolean;
  errorMessage: string | null;
  result: WordSearchResponse | null;
  selectedWord: string | null;
  selectedMatchIndex: number;
  highlightedCells: ReadonlySet<CellKey> | null;
};

const MAX_MATRIX_SIZE = 64;

const parseWordsDistinct = (value: string): string[] => {
  const lines = value.split(/\r?\n/);
  const normalizedKeys = new Set<string>();
  const distinctWords: string[] = [];
  for (let index = 0; index < lines.length; index += 1) {
    const trimmed = lines[index].trim();
    if (trimmed.length === 0) continue;
    const normalizedKey = trimmed.toUpperCase();
    if (normalizedKeys.has(normalizedKey)) continue;
    normalizedKeys.add(normalizedKey);
    distinctWords.push(trimmed);
  }
  return distinctWords;
};

const parseMatrixRows = (value: string): string[] => {
  return value
    .split(/\r?\n/)
    .map((row) => row.trim())
    .filter((row) => row.length > 0);
};

const buildHighlightedCells = (
  match: WordSearchMatch
): ReadonlySet<CellKey> => {
  const highlightedCells = new Set<CellKey>();
  let stepRow = 0;
  let stepCol = 0;
  if (match.dir === "H") stepCol = 1;
  if (match.dir === "V") stepRow = 1;
  for (let offset = 0; offset < match.length; offset += 1) {
    const row = match.row + stepRow * offset;
    const col = match.col + stepCol * offset;
    highlightedCells.add(`${row}:${col}`);
  }
  return highlightedCells;
};

const getRequestUrl = (): string => {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (typeof baseUrl === "string" && baseUrl.trim().length > 0) {
    return `${baseUrl.replace(/\/+$/, "")}/api/word-search/search`;
  }
  return "/api/word-search/search";
};

const extractWordSearchResponse = (
  payload: unknown
): WordSearchResponse | null => {
  if (!payload || typeof payload !== "object") return null;
  const asDirect = payload as Partial<WordSearchResponse>;
  if (
    Array.isArray(asDirect.top) &&
    asDirect.meta &&
    typeof asDirect.meta === "object"
  ) {
    return asDirect as WordSearchResponse;
  }
  const asApiResult = payload as ApiResult<WordSearchResponse>;
  if (asApiResult && asApiResult.data && typeof asApiResult.data === "object") {
    const data = asApiResult.data as Partial<WordSearchResponse>;
    if (Array.isArray(data.top) && data.meta && typeof data.meta === "object") {
      return asApiResult.data;
    }
  }
  return null;
};

const extractApiErrorMessage = (payload: unknown): string | null => {
  if (!payload || typeof payload !== "object") return null;
  const asApiResult = payload as ApiResult<unknown>;
  if (
    asApiResult &&
    asApiResult.error &&
    typeof asApiResult.error === "object"
  ) {
    const message = asApiResult.error.message;
    if (typeof message === "string" && message.trim().length > 0)
      return message;
  }
  return null;
};

export class WordSearchScreen extends React.PureComponent<unknown, State> {
  state: State = {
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

  private validateMatrix(matrix: string[]): {
    isValid: boolean;
    message: string | null;
  } {
    if (!matrix || matrix.length === 0)
      return { isValid: false, message: "Paste a matrix (one row per line)." };
    const rowCount = matrix.length;
    const colCount = matrix[0]?.length ?? 0;
    if (colCount === 0)
      return { isValid: false, message: "Matrix rows cannot be empty." };
    for (let rowIndex = 0; rowIndex < matrix.length; rowIndex += 1) {
      if (matrix[rowIndex].length !== colCount)
        return {
          isValid: false,
          message: "Matrix rows must all have the same length.",
        };
    }
    if (rowCount > MAX_MATRIX_SIZE || colCount > MAX_MATRIX_SIZE) {
      return {
        isValid: false,
        message: `Matrix exceeds the maximum allowed size (${MAX_MATRIX_SIZE}×${MAX_MATRIX_SIZE}).`,
      };
    }
    return { isValid: true, message: null };
  }

  private parseTop(topText: string): {
    top: number | null;
    message: string | null;
  } {
    const trimmed = topText.trim();
    if (trimmed.length === 0) return { top: null, message: null };
    const parsed = Number(trimmed);
    if (Number.isFinite(parsed) === false)
      return { top: null, message: "Top must be a number." };
    if (Number.isInteger(parsed) === false)
      return { top: null, message: "Top must be an integer." };
    if (parsed <= 0)
      return { top: null, message: "Top must be greater than 0." };
    return { top: parsed, message: null };
  }

  private setSelectionFromWord(word: string, matchIndex: number) {
    const result = this.state.result;
    if (!result) {
      this.setState({
        selectedWord: null,
        selectedMatchIndex: 0,
        highlightedCells: null,
      });
      return;
    }
    const selectedItem = result.top.find((x) => x.word === word) ?? null;
    if (
      !selectedItem ||
      !selectedItem.matches ||
      selectedItem.matches.length === 0
    ) {
      this.setState({
        selectedWord: word,
        selectedMatchIndex: 0,
        highlightedCells: null,
      });
      return;
    }
    const safeIndex =
      matchIndex >= 0 && matchIndex < selectedItem.matches.length
        ? matchIndex
        : 0;
    const highlightedCells = buildHighlightedCells(
      selectedItem.matches[safeIndex]
    );
    this.setState({
      selectedWord: word,
      selectedMatchIndex: safeIndex,
      highlightedCells,
    });
  }

  private handleSelectWord = (payload: { word: string }) => {
    this.setSelectionFromWord(payload.word, 0);
  };

  private handleSelectMatch = (payload: {
    word: string;
    matchIndex: number;
  }) => {
    this.setSelectionFromWord(payload.word, payload.matchIndex);
  };

  private handleSearch = async () => {
    const words = parseWordsDistinct(this.state.wordsText);
    const matrix = parseMatrixRows(this.state.matrixText);
    const matrixValidation = this.validateMatrix(matrix);
    if (words.length === 0) {
      this.setState({
        errorMessage: "Add at least one word.",
        result: null,
        selectedWord: null,
        selectedMatchIndex: 0,
        highlightedCells: null,
      });
      return;
    }
    if (matrixValidation.isValid === false) {
      this.setState({
        errorMessage: matrixValidation.message,
        result: null,
        selectedWord: null,
        selectedMatchIndex: 0,
        highlightedCells: null,
      });
      return;
    }
    const topParse = this.parseTop(this.state.topText);
    if (topParse.message) {
      this.setState({ errorMessage: topParse.message });
      return;
    }
    const requestBody: WordSearchRequest = { matrix, words };
    if (topParse.top !== null) requestBody.top = topParse.top;
    this.setState({ isLoading: true, errorMessage: null });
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
        this.setState({
          isLoading: false,
          errorMessage: apiMessage ?? fallbackMessage,
          result: extractedResponse,
          selectedWord: null,
          selectedMatchIndex: 0,
          highlightedCells: null,
        });
        return;
      }
      if (!extractedResponse) {
        this.setState({
          isLoading: false,
          errorMessage: "Unexpected response shape from the API.",
          result: null,
          selectedWord: null,
          selectedMatchIndex: 0,
          highlightedCells: null,
        });
        return;
      }
      const firstWord =
        extractedResponse.top.length > 0 ? extractedResponse.top[0].word : null;
      this.setState({
        isLoading: false,
        errorMessage: null,
        result: extractedResponse,
        selectedWord: firstWord,
        selectedMatchIndex: 0,
        highlightedCells: null,
      });
      if (firstWord) this.setSelectionFromWord(firstWord, 0);
    } catch (error) {
      this.setState({
        isLoading: false,
        errorMessage: "API is unreachable or a network error occurred.",
        result: null,
        selectedWord: null,
        selectedMatchIndex: 0,
        highlightedCells: null,
      });
    }
  };

  render() {
    const words = parseWordsDistinct(this.state.wordsText);
    const matrix = parseMatrixRows(this.state.matrixText);
    const matrixValidation = this.validateMatrix(matrix);
    const topValidation = this.parseTop(this.state.topText);
    const canSearch =
      words.length > 0 &&
      matrixValidation.isValid === true &&
      topValidation.message === null &&
      this.state.isLoading === false;
    const metaLabel =
      this.state.result && this.state.result.meta
        ? `${this.state.result.meta.rows}×${this.state.result.meta.cols} • ${this.state.result.meta.distinctWords} distinct word(s)`
        : null;
    return (
      <div className="grid gap-4">
        <Card className="overflow-hidden">
          <CardContent className="grid gap-3 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="grid gap-1">
                <h1 className="text-base font-semibold">Word Search</h1>
                <p className="text-sm text-muted-foreground">
                  Horizontal (→) and Vertical (↓)
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="grid gap-1">
                  <label className="text-xs text-muted-foreground">Top</label>
                  <Input
                    value={this.state.topText}
                    onChange={(event) =>
                      this.setState({ topText: event.target.value })
                    }
                    inputMode="numeric"
                    className={cn(
                      "h-9 w-20",
                      topValidation.message
                        ? "border-destructive focus-visible:ring-destructive"
                        : ""
                    )}
                    placeholder="10"
                  />
                </div>
                <Button
                  type="button"
                  className="h-9"
                  disabled={!canSearch}
                  onClick={this.handleSearch}
                >
                  {this.state.isLoading ? "Searching..." : "Search"}
                </Button>
              </div>
            </div>
            <Separator />
            {this.state.errorMessage ? (
              <div className="rounded-lg border border-destructive bg-destructive/5 p-3">
                <p className="text-sm text-destructive">
                  {this.state.errorMessage}
                </p>
              </div>
            ) : null}
            {topValidation.message ? (
              <p className="text-xs text-destructive">
                {topValidation.message}
              </p>
            ) : null}
            {metaLabel ? (
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  {metaLabel}
                </Badge>
              </div>
            ) : null}
          </CardContent>
        </Card>
        <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div className="grid gap-4">
            <Card className="overflow-hidden">
              <CardContent className="grid gap-4 p-4">
                <WordsInput
                  value={this.state.wordsText}
                  onChange={(nextValue) =>
                    this.setState({ wordsText: nextValue })
                  }
                />
                <Separator />
                <MatrixInput
                  value={this.state.matrixText}
                  onChange={(nextValue) =>
                    this.setState({ matrixText: nextValue })
                  }
                  helperText={`Max size: ${MAX_MATRIX_SIZE}×${MAX_MATRIX_SIZE}`}
                />
                {matrixValidation.isValid === false && matrix.length > 0 ? (
                  <p className="text-xs text-destructive">
                    {matrixValidation.message}
                  </p>
                ) : null}
              </CardContent>
            </Card>
            <Card className="overflow-hidden">
              <CardContent className="grid gap-3 p-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-sm font-semibold">Matrix Preview</h2>
                  <Badge variant="secondary" className="text-xs">
                    {matrix.length > 0 && (matrix[0]?.length ?? 0) > 0
                      ? `${matrix.length}×${matrix[0].length}`
                      : "—"}
                  </Badge>
                </div>
                <Separator />
                <MatrixGrid
                  matrix={matrix}
                  highlightedCells={this.state.highlightedCells ?? undefined}
                />
              </CardContent>
            </Card>
          </div>
          <ResultsList
            items={this.state.result ? this.state.result.top : []}
            selectedWord={this.state.selectedWord}
            selectedMatchIndex={this.state.selectedMatchIndex}
            onSelectWord={this.handleSelectWord}
            onSelectMatch={this.handleSelectMatch}
          />
        </div>
      </div>
    );
  }
}
