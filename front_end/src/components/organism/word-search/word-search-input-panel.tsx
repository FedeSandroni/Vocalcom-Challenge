import { Badge, Card, CardContent, Separator } from "@/components/atoms";
import { MatrixInput, WordsInput } from "@/components/molecules";
import type { WordSearchInputPanelProps } from "@/types";

export function WordSearchInputPanel({
  wordsValue,
  matrixValue,
  onWordsChange,
  onMatrixChange,
  matrixHelperText,
  matrixErrorText,
}: WordSearchInputPanelProps) {
  return (
    <Card className="overflow-hidden animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
      <CardContent className="grid gap-4 p-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold">Inputs</h2>
          <Badge variant="secondary" className="text-xs">
            Step 1
          </Badge>
        </div>
        <Separator />
        <WordsInput value={wordsValue} onChange={onWordsChange} />
        <Separator />
        <MatrixInput
          value={matrixValue}
          onChange={onMatrixChange}
          helperText={matrixHelperText}
        />
        {matrixErrorText && (
          <p className="text-xs text-destructive">{matrixErrorText}</p>
        )}
      </CardContent>
    </Card>
  );
}
