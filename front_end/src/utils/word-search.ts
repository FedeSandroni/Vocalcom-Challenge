import type {
  MatrixCellKey,
  MatrixValidationState,
  WordSearchMatch,
  WordSearchRequest,
  WordsPreviewState,
} from "@/types";

export const MAX_MATRIX_SIZE = 64;

export const parseWordsDistinct = (value: string): string[] => {
  const lines = value.split(/\r?\n/);
  const normalizedKeys = new Set<string>();
  const distinctWords: string[] = [];

  for (let index = 0; index < lines.length; index += 1) {
    const trimmed = lines[index].trim();
    if (trimmed.length === 0) continue;
    const normalizedKey = trimmed.toUpperCase();
    if (normalizedKeys.has(normalizedKey)) continue;
    normalizedKeys.add(normalizedKey);
    distinctWords.push(trimmed);
  }

  return distinctWords;
};

export const parseMatrixRows = (value: string): string[] => {
  return value
    .split(/\r?\n/)
    .map((row) => row.trim())
    .filter((row) => row.length > 0);
};

export const getMatrixValidationState = (
  value: string
): MatrixValidationState => {
  const rows = parseMatrixRows(value);
  const rowsCount = rows.length;
  const hasRows = rowsCount > 0;
  const colsCount = hasRows ? rows[0].length : 0;

  let hasInconsistentRowLengths = false;
  if (hasRows) {
    for (let index = 0; index < rows.length; index += 1) {
      if (rows[index].length !== colsCount) {
        hasInconsistentRowLengths = true;
        break;
      }
    }
  }

  return {
    rowsCount,
    colsCount,
    hasRows,
    hasInconsistentRowLengths,
  };
};

export const buildWordsPreviewState = (value: string): WordsPreviewState => {
  const lines = value.split(/\r?\n/);
  const normalizedKeys = new Set<string>();
  const preview: WordsPreviewState["preview"] = [];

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
};

export const buildHighlightedCells = (
  match: WordSearchMatch
): ReadonlySet<MatrixCellKey> => {
  const highlightedCells = new Set<MatrixCellKey>();
  let stepRow = 0;
  let stepCol = 0;

  if (match.dir === "H") stepCol = 1;
  if (match.dir === "V") stepRow = 1;

  for (let offset = 0; offset < match.length; offset += 1) {
    const row = match.row + stepRow * offset;
    const col = match.col + stepCol * offset;
    highlightedCells.add(`${row}:${col}`);
  }

  return highlightedCells;
};

export const validateMatrix = (matrix: string[]) => {
  if (!matrix || matrix.length === 0) {
    return { isValid: false, message: "Paste a matrix (one row per line)." };
  }

  const rowCount = matrix.length;
  const colCount = matrix[0]?.length ?? 0;

  if (colCount === 0) {
    return { isValid: false, message: "Matrix rows cannot be empty." };
  }

  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex += 1) {
    if (matrix[rowIndex].length !== colCount) {
      return {
        isValid: false,
        message: "Matrix rows must all have the same length.",
      };
    }
  }

  if (rowCount > MAX_MATRIX_SIZE || colCount > MAX_MATRIX_SIZE) {
    return {
      isValid: false,
      message: `Matrix exceeds the maximum allowed size (${MAX_MATRIX_SIZE}x${MAX_MATRIX_SIZE}).`,
    };
  }

  return { isValid: true, message: null };
};

export const buildWordSearchRequest = (
  matrix: string[],
  words: string[]
): WordSearchRequest => {
  return { matrix, words };
};
