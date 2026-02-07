
export interface QuizResult {
  title: string;
  description: string;
  icon?: string;
}

export enum AppState {
  START = 'START',
  LOADING = 'LOADING',
  RESULT = 'RESULT'
}
