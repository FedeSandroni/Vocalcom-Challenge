"use client";

import * as React from "react";
import { Textarea } from "@/components/atoms";
import { cn } from "@/lib/utils";

type Props = {
  value: string;
  onChange: (nextValue: string) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  className?: string;
};

type ValidationState = {
  rowsCount: number;
  colsCount: number;
  hasRows: boolean;
  hasInconsistentRowLengths: boolean;
};

const DEFAULT_LABEL = "Matrix";
const DEFAULT_PLACEHOLDER =
  "Paste the matrix here (one row per line)\nExample:\nabcde\nfgwio\nchill\npqnsd\nuvdxy";

export class MatrixInput extends React.PureComponent<Props> {
  private getValidationState(value: string): ValidationState {
    const rows = value
      .split(/\r?\n/)
      .map((row) => row.trim())
      .filter((row) => row.length > 0);

    const rowsCount = rows.length;
    const hasRows = rowsCount > 0;

    const colsCount = hasRows ? rows[0].length : 0;

    let hasInconsistentRowLengths = false;

    if (hasRows) {
      for (let index = 0; index < rows.length; index += 1) {
        if (rows[index].length !== colsCount) {
          hasInconsistentRowLengths = true;
          break;
        }
      }
    }

    return {
      rowsCount,
      colsCount,
      hasRows,
      hasInconsistentRowLengths,
    };
  }

  render() {
    const {
      value,
      onChange,
      label = DEFAULT_LABEL,
      placeholder = DEFAULT_PLACEHOLDER,
      helperText,
      className,
    } = this.props;

    const validation = this.getValidationState(value);

    const errorText = validation.hasRows
      ? validation.hasInconsistentRowLengths
        ? "All rows must have the same length."
        : null
      : null;

    const metaText = validation.hasRows
      ? `${validation.rowsCount} row(s) × ${validation.colsCount} column(s)`
      : "No rows detected yet.";

    return (
      <div className={cn("grid gap-1.5", className)}>
        <div className="flex items-end justify-between gap-3">
          <label className="text-xs font-medium text-foreground">{label}</label>
          <span
            className={cn(
              "text-xs",
              validation.hasRows && !validation.hasInconsistentRowLengths
                ? "text-muted-foreground"
                : "text-muted-foreground"
            )}
          >
            {metaText}
          </span>
        </div>

        <Textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={cn(
            "min-h-36 resize-y font-mono text-sm leading-5",
            errorText ? "border-destructive focus-visible:ring-destructive" : ""
          )}
        />

        {helperText ? (
          <p className="text-xs text-muted-foreground">{helperText}</p>
        ) : null}

        {errorText ? (
          <p className="text-xs text-destructive">{errorText}</p>
        ) : null}
      </div>
    );
  }
}
