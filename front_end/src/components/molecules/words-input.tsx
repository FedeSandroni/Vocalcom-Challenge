import classNames from "classnames";
import { useMemo } from "react";
import { Textarea } from "@/components/atoms";
import type { WordsInputProps } from "@/types";
import { buildWordsPreviewState } from "@/utils";
import { WordsPreview } from "./words-preview";

const DEFAULT_LABEL = "Words";
const DEFAULT_PLACEHOLDER =
  "One word per line\nExample:\ncold\nwind\nsnow\nchill";

export function WordsInput({
  value,
  onChange,
  label = DEFAULT_LABEL,
  placeholder = DEFAULT_PLACEHOLDER,
  helperText,
  className,
}: WordsInputProps) {
  const previewState = useMemo(() => buildWordsPreviewState(value), [value]);

  return (
    <div className={classNames("grid gap-1.5", className)}>
      <div className="flex items-end justify-between gap-3">
        <label className="text-xs font-medium text-foreground">{label}</label>
        <span className="text-xs text-muted-foreground">
          {previewState.distinctCount} distinct
          {previewState.duplicatesRemoved > 0 &&
            ` | ${previewState.duplicatesRemoved} duplicate(s) removed`}
        </span>
      </div>

      <Textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="min-h-32 resize-y"
      />

      {helperText && (
        <p className="text-xs text-muted-foreground">{helperText}</p>
      )}

      <WordsPreview state={previewState} />
    </div>
  );
}
