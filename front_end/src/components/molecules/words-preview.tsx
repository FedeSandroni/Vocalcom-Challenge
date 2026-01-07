"use client";

import type { WordsPreviewProps } from "@/types";

const DEFAULT_MAX_PREVIEW = 32;

export function WordsPreview({ state, maxPreview }: WordsPreviewProps) {
  if (state.distinctCount === 0) return null;

  const limit = maxPreview ?? DEFAULT_MAX_PREVIEW;
  const preview = state.preview.slice(0, limit);
  const remaining = state.distinctCount - preview.length;

  return (
    <div className="grid gap-1">
      <p className="text-xs text-muted-foreground">Preview (deduped)</p>
      <div className="flex flex-wrap gap-1.5">
        {preview.map((word) => (
          <span
            key={word.key}
            className="rounded-full border bg-white px-2.5 py-1 text-xs shadow-sm"
          >
            {word.original}
          </span>
        ))}
        {remaining > 0 ? (
          <span className="rounded-full border bg-muted px-2.5 py-1 text-xs text-muted-foreground">
            +{remaining} more
          </span>
        ) : null}
      </div>
    </div>
  );
}
