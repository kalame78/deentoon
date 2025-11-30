export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface VerifiedSource {
  text: string;
  source: string;
  isVerified: boolean;
}