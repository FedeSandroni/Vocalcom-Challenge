"use client";

import type { WordSearchStatusProps } from "@/types";
import { Alert, AlertDescription, AlertTitle } from "@/components/atoms";

export function WordSearchStatus({ errorMessage }: WordSearchStatusProps) {
  if (!errorMessage) return null;

  return (
    <Alert variant="destructive">
      <AlertTitle>Search error</AlertTitle>
      <AlertDescription>{errorMessage}</AlertDescription>
    </Alert>
  );
}
