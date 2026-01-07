"use client";

import type { ResultsListProps } from "@/types";
import { Badge, Card, CardContent, Separator } from "@/components/atoms";
import { cn } from "@/lib/utils";
import { ResultsListItem } from "@/components/molecules/results-list-item";

export function ResultsList({
  items,
  selectedWord,
  selectedMatchIndex,
  onSelectWord,
  onSelectMatch,
  className,
}: ResultsListProps) {
  const hasItems = !!items && items.length > 0;

  return (
    <Card
      className={cn(
        "overflow-hidden animate-in fade-in-0 slide-in-from-bottom-4 duration-500 delay-100",
        className
      )}
    >
      <CardContent className="grid gap-3 p-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold">Results</h2>
          <Badge variant="secondary" className="text-xs">
            {hasItems ? `${items.length} word(s)` : "0 word(s)"}
          </Badge>
        </div>

        <Separator />

        {!hasItems ? (
          <p className="text-sm text-muted-foreground">
            No results yet. Run a search to see matches.
          </p>
        ) : (
          <div className="grid gap-2">
            {items.map((item) => (
              <ResultsListItem
                key={item.word}
                item={item}
                isSelected={selectedWord === item.word}
                selectedMatchIndex={selectedMatchIndex}
                onSelectWord={onSelectWord}
                onSelectMatch={onSelectMatch}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
