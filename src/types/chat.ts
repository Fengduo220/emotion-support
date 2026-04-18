export type MessageRole = 'user' | 'assistant' | 'system';
export type MessageStatus = 'sent' | 'loading' | 'error';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: string;
  status?: MessageStatus;
}

export interface ImageAsset {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  promptHint: string;
}

export type InkPanelStage = 'idle' | 'generating' | 'success' | 'error';

export interface InkPanelState {
  stage: InkPanelStage;
  activeImage: ImageAsset | null;
  pendingTaskId: string | null;
  promptHint?: string;
  errorMessage?: string;
}

export interface ChatSendRequest {
  sessionId: string;
  text: string;
}

export interface ChatSendResponse {
  assistantMessage: ChatMessage;
  imageTask?: {
    taskId: string;
    status: 'queued';
    promptHint: string;
  };
}

export interface ImageTaskResponse {
  taskId: string;
  status: 'processing' | 'success' | 'failed';
  image?: ImageAsset;
  errorMessage?: string;
}
