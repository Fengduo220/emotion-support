type ChatSendRequest = {
  sessionId: string;
  text: string;
};

type StreamHandlers = {
  onStart?: (meta: { id: string; role: 'assistant' }) => void;
  onDelta: (delta: string) => void;
  onDone?: (meta: { createdAt: string; status: 'sent' }) => void;
};

export const chatApi = {
  async sendMessageStream(payload: ChatSendRequest, handlers: StreamHandlers) {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const response = await fetch(`${apiBaseUrl}/chat/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok || !response.body) {
      throw new Error('流式请求失败，请检查 /chat/stream 接口。');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      const parts = buffer.split('\n\n');
      buffer = parts.pop() || '';

      for (const part of parts) {
        const line = part.trim();
        if (!line.startsWith('data:')) continue;

        const jsonText = line.slice(5).trim();
        const event = JSON.parse(jsonText);

        if (event.type === 'start') {
          handlers.onStart?.({
            id: event.id,
            role: event.role,
          });
        } else if (event.type === 'delta') {
          handlers.onDelta(event.delta);
        } else if (event.type === 'done') {
          handlers.onDone?.({
            createdAt: event.createdAt,
            status: event.status,
          });
        }
      }
    }
  },

  async getImageTask(_taskId: string): Promise<never> {
    throw new Error('当前版本未启用国画任务接口，本次仅测试 NLP 流式回复。');
  },
};