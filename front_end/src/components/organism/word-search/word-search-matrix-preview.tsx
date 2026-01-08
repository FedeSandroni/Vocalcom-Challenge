import { Badge, Card, CardContent, Separator } from "@/components/atoms";
import { MatrixGrid } from "@/components/molecules";
import type { WordSearchMatrixPreviewProps } from "@/types";

export function WordSearchMatrixPreview({
  matrix,
  highlightedMatches,
  matrixSizeLabel,
}: WordSearchMatrixPreviewProps) {
  const hasMatrix = matrix.length > 0 && (matrix[0]?.length ?? 0) > 0;

  return (
    <Card className="h-full overflow-hidden animate-in fade-in-0 slide-in-from-bottom-4 duration-500 delay-75">
      <CardContent className="grid h-full grid-rows-[auto_auto_1fr] gap-3 p-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold">Matrix preview</h2>
          <Badge variant="secondary" className="text-xs">
            {hasMatrix ? matrixSizeLabel : "N/A"}
          </Badge>
        </div>
        <Separator />
        <div className="min-h-0 overflow-auto">
          {hasMatrix ? (
            <MatrixGrid matrix={matrix} highlightedMatches={highlightedMatches} />
          ) : (
            <p className="text-sm text-muted-foreground">
              Add a matrix to see the grid preview.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
