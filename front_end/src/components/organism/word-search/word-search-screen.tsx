"use client";

import { Button } from "@/components/atoms";
import { MatrixInput, WordsInput } from "@/components/molecules";
import { useWordSearch } from "@/hooks";
import { MAX_MATRIX_SIZE } from "@/utils";
import { WordSearchHeader } from "./word-search-header";
import { WordSearchMatrixPreview } from "./word-search-matrix-preview";
import { WordSearchStatus } from "./word-search-status";

export function WordSearchScreen() {
  const {
    state,
    words,
    matrix,
    canSearch,
    metaLabel,
    setWordsText,
    setMatrixText,
    handleSearch,
  } = useWordSearch();

  const matrixSizeLabel =
    matrix.length > 0 && (matrix[0]?.length ?? 0) > 0
      ? `${matrix.length}x${matrix[0].length}`
      : "N/A";

  return (
    <section className="relative grid gap-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 right-0 h-64 w-64 rounded-full" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full" />
      </div>
      <WordSearchHeader
        wordsCount={words.length}
        matrixLabel={matrixSizeLabel}
        metaLabel={metaLabel}
      />
      <WordSearchStatus errorMessage={state.errorMessage} />
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:grid-rows-[auto_auto_auto] lg:items-start">
        <WordsInput
          value={state.wordsText}
          onChange={setWordsText}
          className="lg:col-start-1 lg:row-start-1"
        />
        <MatrixInput
          value={state.matrixText}
          onChange={setMatrixText}
          helperText={`Max size: ${MAX_MATRIX_SIZE}x${MAX_MATRIX_SIZE}`}
          className="lg:col-start-1 lg:row-start-2"
        />
        <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-4 lg:self-stretch lg:h-full">
          <WordSearchMatrixPreview
            matrix={matrix}
            highlightedMatches={state.highlightedMatches ?? undefined}
            matrixSizeLabel={matrixSizeLabel}
          />
        </div>
        <div className="flex justify-end lg:col-start-1 lg:row-start-3 lg:justify-start lg:self-end">
          <Button
            type="button"
            className="h-9"
            disabled={!canSearch}
            onClick={handleSearch}
          >
            {state.isLoading ? "Searching..." : "Search"}
          </Button>
        </div>
      </div>
    </section>
  );
}
