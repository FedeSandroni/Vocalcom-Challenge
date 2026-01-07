"use client";

import * as React from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  Separator,
} from "@/components/atoms";
import { cn } from "@/lib/utils";

export type WordSearchMatch = {
  row: number;
  col: number;
  dir: "H" | "V";
  length: number;
};

export type WordSearchTopItem = {
  word: string;
  count: number;
  matches: WordSearchMatch[];
};

type Props = {
  items: WordSearchTopItem[];
  selectedWord?: string | null;
  selectedMatchIndex?: number;
  onSelectWord: (payload: { word: string }) => void;
  onSelectMatch?: (payload: { word: string; matchIndex: number }) => void;
  className?: string;
};

export class ResultsList extends React.PureComponent<Props> {
  private renderMatchSummary(word: string, matches: WordSearchMatch[]) {
    const { selectedWord, selectedMatchIndex, onSelectMatch } = this.props;

    if (!matches || matches.length === 0) return null;

    const isSelectedWord = selectedWord === word;
    const matchCount = matches.length;

    if (!onSelectMatch) {
      return (
        <span className="text-xs text-muted-foreground">
          {matchCount} match(es)
        </span>
      );
    }

    if (!isSelectedWord) {
      return (
        <span className="text-xs text-muted-foreground">
          {matchCount} match(es)
        </span>
      );
    }

    const safeSelectedIndex =
      typeof selectedMatchIndex === "number" && selectedMatchIndex >= 0
        ? selectedMatchIndex
        : 0;

    const canGoPrev = safeSelectedIndex > 0;
    const canGoNext = safeSelectedIndex < matchCount - 1;

    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground">
          Match {Math.min(safeSelectedIndex + 1, matchCount)} / {matchCount}
        </span>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            className="h-7 px-2 text-xs"
            disabled={!canGoPrev}
            onClick={() =>
              onSelectMatch({
                word,
                matchIndex: safeSelectedIndex - 1,
              })
            }
          >
            Prev
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-7 px-2 text-xs"
            disabled={!canGoNext}
            onClick={() =>
              onSelectMatch({
                word,
                matchIndex: safeSelectedIndex + 1,
              })
            }
          >
            Next
          </Button>
        </div>
      </div>
    );
  }

  render() {
    const { items, selectedWord, onSelectWord, className } = this.props;

    const hasItems = !!items && items.length > 0;

    return (
      <Card className={cn("overflow-hidden", className)}>
        <CardContent className="grid gap-3 p-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold">Results</h2>
            <Badge variant="secondary" className="text-xs">
              {hasItems ? `${items.length} word(s)` : "0 word(s)"}
            </Badge>
          </div>

          <Separator />

          {!hasItems ? (
            <p className="text-sm text-muted-foreground">No results yet.</p>
          ) : (
            <div className="grid gap-2">
              {items.map((item) => {
                const isSelected = selectedWord === item.word;

                return (
                  <button
                    key={item.word}
                    type="button"
                    onClick={() => onSelectWord({ word: item.word })}
                    className={cn(
                      "grid w-full gap-1 rounded-lg border p-3 text-left transition",
                      isSelected ? "ring-2 ring-offset-2" : "hover:bg-muted/50"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="grid gap-0.5">
                        <span className="text-sm font-semibold">
                          {item.word}
                        </span>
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

                    {this.renderMatchSummary(item.word, item.matches)}
                  </button>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    );
  }
}
