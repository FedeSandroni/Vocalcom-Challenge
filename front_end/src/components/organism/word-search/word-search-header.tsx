"use client";

import type { WordSearchHeaderProps } from "@/types";
import { Badge, Button, Card, CardContent, Input } from "@/components/atoms";
import { cn } from "@/lib/utils";

export function WordSearchHeader({
  topValue,
  onTopChange,
  onSearch,
  canSearch,
  isSearching,
  topError,
  wordsCount,
  matrixLabel,
  metaLabel,
}: WordSearchHeaderProps) {
  return (
    <Card className="relative overflow-hidden border-muted bg-linear-to-br from-slate-50 via-white to-amber-50 animate-in fade-in-0 duration-500">
      <CardContent className="grid gap-4 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                Word Search
              </Badge>
              <Badge variant="outline" className="text-xs">
                H / V directions
              </Badge>
            </div>
            <h1 className="text-xl font-semibold tracking-tight">
              Find matches fast
            </h1>
            <p className="text-sm text-muted-foreground">
              Paste your matrix, add words, and inspect every occurrence.
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-[auto_auto] sm:items-end">
            <div className="grid gap-1">
              <label className="text-xs text-muted-foreground">Top</label>
              <Input
                value={topValue}
                onChange={(event) => onTopChange(event.target.value)}
                inputMode="numeric"
                className={cn(
                  "h-9 w-24",
                  topError
                    ? "border-destructive focus-visible:ring-destructive"
                    : ""
                )}
                placeholder="10"
              />
              {topError ? (
                <span className="text-xs text-destructive">{topError}</span>
              ) : null}
            </div>
            <Button
              type="button"
              className="h-9"
              disabled={!canSearch}
              onClick={onSearch}
            >
              {isSearching ? "Searching..." : "Search"}
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="text-xs">
            Words: {wordsCount}
          </Badge>
          <Badge variant="secondary" className="text-xs">
            Matrix: {matrixLabel}
          </Badge>
          {metaLabel ? (
            <Badge className="text-xs" variant="default">
              Last run: {metaLabel}
            </Badge>
          ) : (
            <Badge variant="outline" className="text-xs">
              No results yet
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
