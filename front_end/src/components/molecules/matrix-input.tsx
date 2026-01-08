import classNames from "classnames";
import { useMemo } from "react";
import { Textarea } from "@/components/atoms";
import type { MatrixInputProps } from "@/types";
import { getMatrixValidationState } from "@/utils";

const DEFAULT_LABEL = "Matrix";
const DEFAULT_PLACEHOLDER =
  "Paste the matrix here (one row per line)\nExample:\nabcde\nfgwio\nchill\npqnsd\nuvdxy";

export function MatrixInput({
  value,
  onChange,
  label = DEFAULT_LABEL,
  placeholder = DEFAULT_PLACEHOLDER,
  helperText,
  className,
}: MatrixInputProps) {
  const validation = useMemo(() => getMatrixValidationState(value), [value]);

  const errorText = validation.hasRows
    ? validation.hasInconsistentRowLengths
      ? "All rows must have the same length."
      : null
    : null;

  const metaText = validation.hasRows
    ? `${validation.rowsCount} row(s) x ${validation.colsCount} column(s)`
    : "No rows detected yet.";

  return (
    <div className={classNames("grid gap-1.5", className)}>
      <div className="flex items-end justify-between gap-3">
        <label className="text-xs font-medium text-foreground">{label}</label>
        <span className="text-xs text-muted-foreground">{metaText}</span>
      </div>

      <Textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={classNames(
          "min-h-36 resize-y font-mono text-sm leading-5",
          errorText && "border-destructive focus-visible:ring-destructive"
        )}
      />

      {helperText && (
        <p className="text-xs text-muted-foreground">{helperText}</p>
      )}

      {errorText && <p className="text-xs text-destructive">{errorText}</p>}
    </div>
  );
}
