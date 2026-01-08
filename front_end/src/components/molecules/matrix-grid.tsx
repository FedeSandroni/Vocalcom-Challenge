"use client";

import classNames from "classnames";
import { useMemo } from "react";
import {
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import type { MatrixCellKey, MatrixGridProps, WordSearchMatch } from "@/types";

type MatrixRow = {
  rowIndex: number;
  cells: string[];
};

export function MatrixGrid({
  matrix,
  highlightedMatches,
  className,
  cellClassName,
  onCellClick,
}: MatrixGridProps) {
  if (!matrix || matrix.length === 0) return null;

  const rowCount = matrix.length;
  const colCount = matrix[0]?.length ?? 0;

  if (colCount === 0) return null;

  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex += 1) {
    if (matrix[rowIndex].length !== colCount) return null;
  }

  const data = useMemo<MatrixRow[]>(
    () =>
      matrix.map((rowText, rowIndex) => ({
        rowIndex,
        cells: Array.from(rowText),
      })),
    [matrix]
  );

  const columns = useMemo<ColumnDef<MatrixRow>[]>(
    () =>
      Array.from({ length: colCount }, (_, colIndex) => ({
        id: `col-${colIndex}`,
        accessorFn: (row) => row.cells[colIndex],
        cell: (info) => info.getValue(),
      })),
    [colCount]
  );

  const highlightMap = useMemo(() => {
    if (!highlightedMatches || highlightedMatches.length === 0) return null;
    const map = new Map<
      MatrixCellKey,
      {
        h: boolean;
        v: boolean;
        hStart: boolean;
        hEnd: boolean;
        vStart: boolean;
        vEnd: boolean;
      }
    >();

    const markCell = (
      row: number,
      col: number,
      direction: WordSearchMatch["dir"],
      isStart: boolean,
      isEnd: boolean
    ) => {
      const key: MatrixCellKey = `${row}:${col}`;
      const existing = map.get(key) || {
        h: false,
        v: false,
        hStart: false,
        hEnd: false,
        vStart: false,
        vEnd: false,
      };

      if (direction === "H") {
        existing.h = true;
        existing.hStart = existing.hStart || isStart;
        existing.hEnd = existing.hEnd || isEnd;
      }
      if (direction === "V") {
        existing.v = true;
        existing.vStart = existing.vStart || isStart;
        existing.vEnd = existing.vEnd || isEnd;
      }

      map.set(key, existing);
    };

    highlightedMatches.forEach((match) => {
      for (let offset = 0; offset < match.length; offset += 1) {
        const row = match.row + (match.dir === "V" ? offset : 0);
        const col = match.col + (match.dir === "H" ? offset : 0);
        markCell(
          row,
          col,
          match.dir,
          offset === 0,
          offset === match.length - 1
        );
      }
    });

    return map;
  }, [highlightedMatches]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className={classNames("w-full overflow-auto", className)}>
      <table
        role="grid"
        aria-rowcount={rowCount}
        aria-colcount={colCount}
        aria-label="Character matrix grid"
        className="border-separate border-spacing-0"
      >
        <tbody>
          {table.getRowModel().rows.map((row) => {
            return (
              <tr key={row.id} className="transition-colors">
                {row.getVisibleCells().map((cell, colIndex) => {
                  const char = cell.getValue() as string;
                  const rowIndex = row.original.rowIndex;
                  const cellKey: MatrixCellKey = `${rowIndex}:${colIndex}`;
                  const matchInfo = highlightMap
                    ? highlightMap.get(cellKey)
                    : null;
                  const isMatchCell =
                    matchInfo !== null && matchInfo !== undefined;
                  const isHorizontal = isMatchCell && matchInfo.h;
                  const isVertical = isMatchCell && matchInfo.v;

                  return (
                    <td key={cell.id}>
                      <div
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
                                if (
                                  event.key !== "Enter" &&
                                  event.key !== " "
                                ) {
                                  return;
                                }
                                event.preventDefault();
                                onCellClick({
                                  row: rowIndex,
                                  col: colIndex,
                                  char,
                                });
                              }
                            : undefined
                        }
                        className={classNames(
                          "flex h-9 w-9 select-none items-center justify-center border text-sm font-medium leading-none",
                          "sm:h-10 sm:w-10",
                          isMatchCell
                            ? "border-amber-200 bg-amber-200"
                            : "rounded-md bg-white",
                          isMatchCell && isHorizontal && "rounded-none",
                          isMatchCell && isVertical && "rounded-none",
                          isMatchCell && matchInfo?.hStart && "rounded-l-md",
                          isMatchCell && matchInfo?.hEnd && "rounded-r-md",
                          isMatchCell && matchInfo?.vStart && "rounded-t-md",
                          isMatchCell && matchInfo?.vEnd && "rounded-b-md",
                          isMatchCell &&
                            isHorizontal &&
                            !matchInfo?.hStart &&
                            "border-l-0",
                          isMatchCell &&
                            isHorizontal &&
                            !matchInfo?.hEnd &&
                            "border-r-0",
                          isMatchCell &&
                            isVertical &&
                            !matchInfo?.vStart &&
                            "border-t-0",
                          isMatchCell &&
                            isVertical &&
                            !matchInfo?.vEnd &&
                            "border-b-0",
                          onCellClick && "cursor-pointer",
                          cellClassName
                        )}
                        aria-label={`Row ${rowIndex + 1}, Column ${
                          colIndex + 1
                        }, ${char}`}
                      >
                        {char}
                      </div>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
