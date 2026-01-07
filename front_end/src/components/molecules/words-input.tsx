"use client";

import * as React from "react";
import type { WordsInputProps } from "@/types";
import { Textarea } from "@/components/atoms";
import { buildWordsPreviewState } from "@/lib/word-search";
import { cn } from "@/lib/utils";
import { WordsPreview } from "@/components/molecules/words-preview";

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
  const previewState = React.useMemo(
    () => buildWordsPreviewState(value),
    [value]
  );

  return (
    <div className={cn("grid gap-1.5", className)}>
      <div className="flex items-end justify-between gap-3">
        <label className="text-xs font-medium text-foreground">{label}</label>
        <span className="text-xs text-muted-foreground">
          {previewState.distinctCount} distinct
          {previewState.duplicatesRemoved > 0
            ? ` | ${previewState.duplicatesRemoved} duplicate(s) removed`
            : ""}
        </span>
      </div>

      <Textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="min-h-32 resize-y"
      />

      {helperText ? (
        <p className="text-xs text-muted-foreground">{helperText}</p>
      ) : null}

      <WordsPreview state={previewState} />
    </div>
  );
}
