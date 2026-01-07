export type MatrixInputProps = {
  value: string;
  onChange: (nextValue: string) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  className?: string;
};

export type MatrixValidationState = {
  rowsCount: number;
  colsCount: number;
  hasRows: boolean;
  hasInconsistentRowLengths: boolean;
};
