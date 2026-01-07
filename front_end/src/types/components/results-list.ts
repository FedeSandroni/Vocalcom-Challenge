import type { WordSearchTopItem } from "@/types/word-search";

export type ResultsListProps = {
  items: WordSearchTopItem[];
  selectedWord?: string | null;
  selectedMatchIndex?: number;
  onSelectWord: (payload: { word: string }) => void;
  onSelectMatch?: (payload: { word: string; matchIndex: number }) => void;
  className?: string;
};

export type ResultsListItemProps = {
  item: WordSearchTopItem;
  isSelected: boolean;
  selectedMatchIndex?: number;
  onSelectWord: (payload: { word: string }) => void;
  onSelectMatch?: (payload: { word: string; matchIndex: number }) => void;
};

export type ResultsMatchControlsProps = {
  word: string;
  matchesCount: number;
  selectedIndex: number;
  onSelectMatch?: (payload: { word: string; matchIndex: number }) => void;
};
