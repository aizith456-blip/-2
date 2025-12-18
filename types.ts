
export enum AppStep {
  IDLE = 'IDLE',
  EDIT_OUTLINE = 'EDIT_OUTLINE',
  GENERATING = 'GENERATING',
  RESULT = 'RESULT'
}

export interface PostPage {
  id: string;
  type: '封面' | '内容' | '总结';
  title: string;
  subtitle?: string;
  content: string;
  visualPrompt: string;
  imageUrl?: string;
}

export interface CreationHistory {
  id: string;
  topic: string;
  timestamp: number;
  pages: PostPage[];
}
