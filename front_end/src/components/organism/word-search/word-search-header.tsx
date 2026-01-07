import { Badge, Button, Card, CardContent } from "@/components/atoms";
import type { WordSearchHeaderProps } from "@/types";

export function WordSearchHeader({
  onSearch,
  canSearch,
  isSearching,
  wordsCount,
  matrixLabel,
  metaLabel,
}: WordSearchHeaderProps) {
  return (
    <Card className="relative overflow-hidden animate-in fade-in-0 duration-500">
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

          <div className="grid gap-2">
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
