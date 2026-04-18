import { create } from 'zustand';
import { chatApi } from '@/services/api/chatApi';
import type { ChatMessage, InkPanelState } from '@/types/chat';

const POLL_INTERVAL = 1800;

const createSessionId = () => `session-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;

const createGreeting = (): ChatMessage => ({
  id: 'greeting',
  role: 'assistant',
  content:
    '你好，欢迎来到静墨陪伴。这里是一个节奏很慢的角落，你可以先说说，此刻最想被理解的是什么。',
  createdAt: new Date().toISOString(),
  status: 'sent',
});

const createLoadingMessage = (): ChatMessage => ({
  id: `loading-${Date.now()}`,
  role: 'assistant',
  content: '正在整理想说的话…',
  createdAt: new Date().toISOString(),
  status: 'loading',
});

let activePollToken = 0;

interface ChatStore {
  sessionId: string;
  messages: ChatMessage[];
  isSending: boolean;
  composerValue: string;
  panel: InkPanelState;
  sendError: string | null;
  setComposerValue: (value: string) => void;
  sendMessage: (value: string) => Promise<void>;
  resetConversation: () => void;
  clearSendError: () => void;
}

async function pollImageTask(taskId: string, token: number, updatePanel: (panel: InkPanelState) => void) {
  const result = await chatApi.getImageTask(taskId);

  if (token !== activePollToken) {
    return;
  }

  if (result.status === 'processing') {
    window.setTimeout(() => {
      void pollImageTask(taskId, token, updatePanel);
    }, POLL_INTERVAL);
    return;
  }

  if (result.status === 'failed') {
    updatePanel({
      stage: 'error',
      pendingTaskId: null,
      activeImage: null,
      errorMessage: result.errorMessage,
    });
    return;
  }

  updatePanel({
    stage: 'success',
    pendingTaskId: null,
    activeImage: result.image ?? null,
    promptHint: result.image?.promptHint,
    errorMessage: undefined,
  });
}

export const useChatStore = create<ChatStore>((set, get) => ({
  sessionId: createSessionId(),
  messages: [createGreeting()],
  isSending: false,
  composerValue: '',
  panel: {
    stage: 'idle',
    activeImage: null,
    pendingTaskId: null,
    errorMessage: undefined,
  },
  sendError: null,
  setComposerValue: (value) => set({ composerValue: value }),
  clearSendError: () => set({ sendError: null }),
  sendMessage: async (value) => {
    const text = value.trim();
    if (!text || get().isSending) {
      return;
    }

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      createdAt: new Date().toISOString(),
      status: 'sent',
    };

    const loadingMessage = createLoadingMessage();

    set((state) => ({
      isSending: true,
      sendError: null,
      composerValue: '',
      messages: [...state.messages, userMessage, loadingMessage],
    }));

    try {
      const response = await chatApi.sendMessage({
        sessionId: get().sessionId,
        text,
      });

      set((state) => ({
        isSending: false,
        messages: state.messages.map((message) =>
          message.id === loadingMessage.id ? response.assistantMessage : message,
        ),
      }));

      if (response.imageTask) {
        activePollToken += 1;
        const nextToken = activePollToken;

        set((state) => ({
          panel: {
            stage: 'generating',
            activeImage: state.panel.activeImage,
            pendingTaskId: response.imageTask?.taskId ?? null,
            promptHint: response.imageTask?.promptHint,
            errorMessage: undefined,
          },
        }));

        void pollImageTask(response.imageTask.taskId, nextToken, (panel) => set({ panel }));
      }
    } catch (error) {
      set((state) => ({
        isSending: false,
        sendError: error instanceof Error ? error.message : '消息发送失败，请稍后重试。',
        messages: state.messages.map((message) =>
          message.id === loadingMessage.id
            ? {
                ...message,
                content: '这次回复没有成功抵达，请稍后再试一次。',
                status: 'error',
              }
            : message,
        ),
      }));
    }
  },
  resetConversation: () => {
    activePollToken += 1;
    set({
      sessionId: createSessionId(),
      messages: [createGreeting()],
      isSending: false,
      composerValue: '',
      sendError: null,
      panel: {
        stage: 'idle',
        activeImage: null,
        pendingTaskId: null,
        errorMessage: undefined,
      },
    });
  },
}));
