import { create } from 'zustand';
import { chatApi } from '@/services/api/chatApi';
import type { ChatMessage, InkPanelState } from '@/types/chat';
import { visualApi } from '@/services/api/visualApi';
// const IMAGE_TRIGGER_EVERY = 1;
const FIRST_IMAGE_TRIGGER_TURN = 3;
const IMAGE_TRIGGER_INTERVAL = 5;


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
    const previousUserCount = get().messages.filter((message) => message.role === 'user').length;
    const currentUserTurn = previousUserCount + 1;
    const shouldGenerateImage =
      currentUserTurn >= FIRST_IMAGE_TRIGGER_TURN &&
      (currentUserTurn - FIRST_IMAGE_TRIGGER_TURN) % IMAGE_TRIGGER_INTERVAL === 0;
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
      await chatApi.sendMessageStream(
        {
          sessionId: get().sessionId,
          text,
        },
        {
          onDelta: (delta) => {
            set((state) => ({
              messages: state.messages.map((message) =>
                message.id === loadingMessage.id
                  ? {
                      ...message,
                      content:
                        message.status === 'loading' &&
                        message.content === '正在整理想说的话…'
                          ? delta
                          : message.content + delta,
                    }
                  : message,
              ),
            }));
          },


          onDone: async (meta) => {
            set((state) => ({
              isSending: false,
              messages: state.messages.map((message) =>
                message.id === loadingMessage.id
                  ? {
                      ...message,
                      createdAt: meta.createdAt,
                      status: 'sent',
                    }
                  : message,
              ),
            }));

            if (!shouldGenerateImage) {
              return;
            }

            set((state) => ({
              panel: {
                ...state.panel,
                stage: 'generating',
                pendingTaskId: null,
                errorMessage: undefined,
              },
            }));

            try {
              const imageResult = await visualApi.generateImage({
                emotion_input: text,
                seed: 42,
                width: 1024,
                height: 1024,
              });

              const imageSrc = visualApi.resolveImageSrc(imageResult);

              set(() => ({
                panel: {
                  stage: 'success',
                  pendingTaskId: null,
                  errorMessage: undefined,
                  promptHint: imageResult.final_prompt,
                  activeImage: {
                    id: `img-${Date.now()}`,
                    title: '当前情绪国画',
                    description: imageResult.cleaned_composition || imageResult.raw_composition,
                    imageUrl: imageSrc,
                    promptHint: imageResult.final_prompt,
                  },
                },
              }));
            } catch (error) {
              set((state) => ({
                panel: {
                  ...state.panel,
                  stage: 'error',
                  pendingTaskId: null,
                  activeImage: state.panel.activeImage,
                  errorMessage: error instanceof Error ? error.message : '国画生成失败',
                },
              }));
            }
          },         
        },
      );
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
