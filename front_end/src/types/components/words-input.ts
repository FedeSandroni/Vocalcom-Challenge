export type WordsInputProps = {
  value: string;
  onChange: (nextValue: string) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  className?: string;
};

export type WordsPreviewWord = {
  original: string;
  key: string;
};

export type WordsPreviewState = {
  totalLines: number;
  nonEmptyLines: number;
  distinctCount: number;
  duplicatesRemoved: number;
  preview: WordsPreviewWord[];
};

export type WordsPreviewProps = {
  state: WordsPreviewState;
  maxPreview?: number;
};
