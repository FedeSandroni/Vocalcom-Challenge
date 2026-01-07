"use client";

import { ResultsList } from "@/components/molecules/results-list";
import { MAX_MATRIX_SIZE } from "@/lib/word-search";
import { useWordSearch } from "@/hooks/use-word-search";
import { WordSearchHeader } from "@/components/organism/word-search/word-search-header";
import { WordSearchInputPanel } from "@/components/organism/word-search/word-search-input-panel";
import { WordSearchMatrixPreview } from "@/components/organism/word-search/word-search-matrix-preview";
import { WordSearchStatus } from "@/components/organism/word-search/word-search-status";

export function WordSearchScreen() {
  const {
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
  } = useWordSearch();

  const matrixSizeLabel =
    matrix.length > 0 && (matrix[0]?.length ?? 0) > 0
      ? `${matrix.length}x${matrix[0].length}`
      : "n/a";

  const matrixErrorText =
    matrixValidation.isValid === false && matrix.length > 0
      ? matrixValidation.message
      : null;
  const panelMatrixErrorText =
    matrixErrorText === "Matrix rows must all have the same length."
      ? null
      : matrixErrorText;

  return (
    <section className="relative grid gap-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 right-0 h-64 w-64 rounded-full bg-amber-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl" />
      </div>

      <WordSearchHeader
        topValue={state.topText}
        onTopChange={setTopText}
        onSearch={handleSearch}
        canSearch={canSearch}
        isSearching={state.isLoading}
        topError={topValidation.message}
        wordsCount={words.length}
        matrixLabel={matrixSizeLabel}
        metaLabel={metaLabel}
      />

      <WordSearchStatus errorMessage={state.errorMessage} />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="grid gap-6">
          <WordSearchInputPanel
            wordsValue={state.wordsText}
            matrixValue={state.matrixText}
            onWordsChange={setWordsText}
            onMatrixChange={setMatrixText}
            matrixHelperText={`Max size: ${MAX_MATRIX_SIZE}x${MAX_MATRIX_SIZE}`}
            matrixErrorText={panelMatrixErrorText}
          />
          <WordSearchMatrixPreview
            matrix={matrix}
            highlightedCells={state.highlightedCells ?? undefined}
            matrixSizeLabel={matrixSizeLabel}
          />
        </div>

        <ResultsList
          items={state.result ? state.result.top : []}
          selectedWord={state.selectedWord}
          selectedMatchIndex={state.selectedMatchIndex}
          onSelectWord={handleSelectWord}
          onSelectMatch={handleSelectMatch}
          className="lg:sticky lg:top-6"
        />
      </div>
    </section>
  );
}
