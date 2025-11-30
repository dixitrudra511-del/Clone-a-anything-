export interface CloneResponse {
  html: string;
  summary: string;
  suggestedImprovements: string[];
}

export interface HistoryItem {
  id: string;
  prompt: string;
  timestamp: number;
  result: CloneResponse;
}

export enum AppState {
  LANDING = 'LANDING',
  GENERATING = 'GENERATING',
  STUDIO = 'STUDIO'
}

export type ViewMode = 'PREVIEW' | 'CODE';