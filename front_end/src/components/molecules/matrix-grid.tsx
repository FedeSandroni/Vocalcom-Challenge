"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type CellKey = `${number}:${number}`;

type Props = {
  matrix: string[];
  highlightedCells?: ReadonlySet<CellKey>;
  className?: string;
  cellClassName?: string;
  onCellClick?: (payload: { row: number; col: number; char: string }) => void;
};

export class MatrixGrid extends React.PureComponent<Props> {
  render() {
    const { matrix, highlightedCells, className, cellClassName, onCellClick } =
      this.props;

    if (!matrix || matrix.length === 0) return null;

    const rowCount = matrix.length;
    const colCount = matrix[0]?.length ?? 0;

    if (colCount === 0) return null;

    for (let rowIndex = 0; rowIndex < matrix.length; rowIndex += 1) {
      if (matrix[rowIndex].length !== colCount) return null;
    }

    return (
      <div className={cn("w-full overflow-x-auto", className)}>
        <div
          role="grid"
          aria-rowcount={rowCount}
          aria-colcount={colCount}
          aria-label="Character matrix grid"
          className="grid w-max gap-1"
          style={{ gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))` }}
        >
          {matrix.map((rowText, rowIndex) =>
            Array.from(rowText).map((char, colIndex) => {
              const cellKey: CellKey = `${rowIndex}:${colIndex}`;
              const isHighlighted = highlightedCells
                ? highlightedCells.has(cellKey)
                : false;

              return (
                <div
                  key={cellKey}
                  role={onCellClick ? "button" : "gridcell"}
                  tabIndex={onCellClick ? 0 : -1}
                  onClick={
                    onCellClick
                      ? () =>
                          onCellClick({
                            row: rowIndex,
                            col: colIndex,
                            char,
                          })
                      : undefined
                  }
                  onKeyDown={
                    onCellClick
                      ? (event) => {
                          if (event.key !== "Enter" && event.key !== " ")
                            return;
                          event.preventDefault();
                          onCellClick({
                            row: rowIndex,
                            col: colIndex,
                            char,
                          });
                        }
                      : undefined
                  }
                  className={cn(
                    "flex h-9 w-9 select-none items-center justify-center rounded-md border bg-white text-sm font-medium leading-none",
                    "sm:h-10 sm:w-10",
                    isHighlighted && "ring-2 ring-offset-2",
                    onCellClick && "cursor-pointer",
                    cellClassName
                  )}
                  aria-label={`Row ${rowIndex + 1}, Column ${
                    colIndex + 1
                  }, ${char}`}
                >
                  {char}
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  }
}
