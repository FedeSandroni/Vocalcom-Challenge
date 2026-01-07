import { Alert, AlertDescription, AlertTitle } from "@/components/atoms";
import type { WordSearchStatusProps } from "@/types";

export function WordSearchStatus({ errorMessage }: WordSearchStatusProps) {
  if (!errorMessage) return null;

  return (
    <Alert variant="destructive">
      <AlertTitle>Search error</AlertTitle>
      <AlertDescription>{errorMessage}</AlertDescription>
    </Alert>
  );
}
