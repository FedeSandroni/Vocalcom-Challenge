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

type PreviewWord = {
  original: string;
  key: string;
};

type PreviewState = {
  totalLines: number;
  nonEmptyLines: number;
  distinctCount: number;
  duplicatesRemoved: number;
  preview: PreviewWord[];
};

const DEFAULT_LABEL = "Words";
const DEFAULT_PLACEHOLDER =
  "One word per line\nExample:\ncold\nwind\nsnow\nchill";

export class WordsInput extends React.PureComponent<Props> {
  private buildPreviewState(value: string): PreviewState {
    const lines = value.split(/\r?\n/);

    const normalizedKeys = new Set<string>();
    const preview: PreviewWord[] = [];

    let nonEmptyLines = 0;
    let duplicatesRemoved = 0;

    for (let index = 0; index < lines.length; index += 1) {
      const raw = lines[index];
      const trimmed = raw.trim();

      if (trimmed.length === 0) continue;

      nonEmptyLines += 1;

      const key = trimmed.toUpperCase();

      if (normalizedKeys.has(key)) {
        duplicatesRemoved += 1;
        continue;
      }

      normalizedKeys.add(key);
      preview.push({ original: trimmed, key });
    }

    return {
      totalLines: lines.length,
      nonEmptyLines,
      distinctCount: preview.length,
      duplicatesRemoved,
      preview,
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

    const previewState = this.buildPreviewState(value);

    return (
      <div className={cn("grid gap-1.5", className)}>
        <div className="flex items-end justify-between gap-3">
          <label className="text-xs font-medium text-foreground">{label}</label>
          <span className="text-xs text-muted-foreground">
            {previewState.distinctCount} distinct
            {previewState.duplicatesRemoved > 0
              ? ` • ${previewState.duplicatesRemoved} duplicate(s) removed`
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

        {previewState.distinctCount > 0 ? (
          <div className="grid gap-1">
            <p className="text-xs text-muted-foreground">Preview (deduped)</p>
            <div className="flex flex-wrap gap-1.5">
              {previewState.preview.slice(0, 32).map((word) => (
                <span
                  key={word.key}
                  className="rounded-md border bg-white px-2 py-1 text-xs"
                >
                  {word.original}
                </span>
              ))}
              {previewState.distinctCount > 32 ? (
                <span className="rounded-md border bg-muted px-2 py-1 text-xs text-muted-foreground">
                  +{previewState.distinctCount - 32} more
                </span>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    );
  }
}
