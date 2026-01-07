"use client";

import type { WordSearchMatrixPreviewProps } from "@/types";
import { Badge, Card, CardContent, Separator } from "@/components/atoms";
import { MatrixGrid } from "@/components/molecules/matrix-grid";

export function WordSearchMatrixPreview({
  matrix,
  highlightedCells,
  matrixSizeLabel,
}: WordSearchMatrixPreviewProps) {
  const hasMatrix = matrix.length > 0 && (matrix[0]?.length ?? 0) > 0;

  return (
    <Card className="overflow-hidden animate-in fade-in-0 slide-in-from-bottom-4 duration-500 delay-75">
      <CardContent className="grid gap-3 p-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold">Matrix preview</h2>
          <Badge variant="secondary" className="text-xs">
            {hasMatrix ? matrixSizeLabel : "n/a"}
          </Badge>
        </div>
        <Separator />
        {hasMatrix ? (
          <MatrixGrid matrix={matrix} highlightedCells={highlightedCells} />
        ) : (
          <p className="text-sm text-muted-foreground">
            Add a matrix to see the grid preview.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
