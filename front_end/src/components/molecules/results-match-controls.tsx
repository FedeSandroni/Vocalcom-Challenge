"use client";

import type { ResultsMatchControlsProps } from "@/types";
import { Button } from "@/components/atoms";

export function ResultsMatchControls({
  word,
  matchesCount,
  selectedIndex,
  onSelectMatch,
}: ResultsMatchControlsProps) {
  if (!matchesCount) {
    return <span className="text-xs text-muted-foreground">0 match(es)</span>;
  }

  if (!onSelectMatch) {
    return (
      <span className="text-xs text-muted-foreground">
        {matchesCount} match(es)
      </span>
    );
  }

  const safeIndex = selectedIndex >= 0 ? selectedIndex : 0;
  const canGoPrev = safeIndex > 0;
  const canGoNext = safeIndex < matchesCount - 1;

  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs text-muted-foreground">
        Match {Math.min(safeIndex + 1, matchesCount)} / {matchesCount}
      </span>
      <div className="flex items-center gap-1">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!canGoPrev}
          onClick={(event) => {
            event.stopPropagation();
            onSelectMatch({ word, matchIndex: safeIndex - 1 });
          }}
        >
          Prev
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!canGoNext}
          onClick={(event) => {
            event.stopPropagation();
            onSelectMatch({ word, matchIndex: safeIndex + 1 });
          }}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
