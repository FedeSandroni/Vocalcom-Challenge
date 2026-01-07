"use client";

import type { ResultsListItemProps } from "@/types";
import { Badge, Button } from "@/components/atoms";
import { cn } from "@/lib/utils";
import { ResultsMatchControls } from "@/components/molecules/results-match-controls";

export function ResultsListItem({
  item,
  isSelected,
  selectedMatchIndex,
  onSelectWord,
  onSelectMatch,
}: ResultsListItemProps) {
  return (
    <Button
      variant="outline"
      asChild
      className={cn(
        "grid h-auto w-full gap-2 rounded-lg border p-3 text-left transition",
        isSelected
          ? "bg-amber-50 ring-2 ring-amber-200 ring-offset-2"
          : "hover:bg-muted/60"
      )}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelectWord({ word: item.word })}
        onKeyDown={(event) => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          onSelectWord({ word: item.word });
        }}
        className="grid gap-2"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="grid gap-0.5">
            <span className="text-sm font-semibold">{item.word}</span>
            <span className="text-xs text-muted-foreground">
              {item.count} occurrence(s)
            </span>
          </div>
          <Badge
            className="text-xs"
            variant={isSelected ? "default" : "secondary"}
          >
            {item.matches?.length ?? 0}
          </Badge>
        </div>

        <ResultsMatchControls
          word={item.word}
          matchesCount={item.matches?.length ?? 0}
          selectedIndex={selectedMatchIndex ?? 0}
          onSelectMatch={isSelected ? onSelectMatch : undefined}
        />
      </div>
    </Button>
  );
}
