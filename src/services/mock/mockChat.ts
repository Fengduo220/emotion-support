import type {
  ChatMessage,
  ChatSendRequest,
  ChatSendResponse,
  ImageTaskResponse,
} from '@/types/chat';
import { mockPaintings } from './mockPaintings';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const sessionTurns = new Map<string, number>();
const imageTasks = new Map<
  string,
  {
    pollsLeft: number;
    willFail: boolean;
    imageIndex: number;
  }
>();

const messageTemplates = {
  anxious: [
    '我在这里。先不用急着把事情一次想清楚，你可以只告诉我，现在最让你绷紧的那一小部分是什么。',
    '听起来你已经撑了很久。我们先把节奏放慢一点，把呼吸找回来，再一起看这件事。',
  ],
  lonely: [
    '被忽略的感觉会很重。你现在能来到这里说出来，本身就是在给自己一点照顾。',
    '你不是在“想太多”。当人很需要被理解的时候，安静也会变得很大声。',
  ],
  tired: [
    '你已经很努力了。此刻也许不一定要继续往前冲，先允许自己短暂停一下。',
    '累的时候，最需要的往往不是更多道理，而是一点不被催促的空间。',
  ],
  calm: [
    '谢谢你把这一刻交给我。你可以慢慢说，我们不赶时间。',
    '我会陪你把这段情绪放轻一点，不需要马上变得更好。',
  ],
};

function pickReply(text: string, turn: number) {
  const normalized = text.toLowerCase();
  const isAnxious = /(焦虑|害怕|担心|紧张|慌|anxious|stress)/.test(normalized);
  const isLonely = /(孤独|没人|失落|委屈|难过|lonely|sad)/.test(normalized);
  const isTired = /(累|疲惫|撑不住|倦|burnout|tired)/.test(normalized);

  if (isAnxious) {
    return messageTemplates.anxious[turn % messageTemplates.anxious.length];
  }

  if (isLonely) {
    return messageTemplates.lonely[turn % messageTemplates.lonely.length];
  }

  if (isTired) {
    return messageTemplates.tired[turn % messageTemplates.tired.length];
  }

  return messageTemplates.calm[turn % messageTemplates.calm.length];
}

function shouldGenerateImage(turn: number, text: string) {
  return /(画|国画|图片|想看看)/.test(text) || turn % 3 === 0;
}

function createTask(turn: number) {
  const taskId = `image-task-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
  imageTasks.set(taskId, {
    pollsLeft: 2,
    willFail: turn % 6 === 0,
    imageIndex: turn % mockPaintings.length,
  });
  return taskId;
}

export async function mockSendMessage(
  request: ChatSendRequest,
): Promise<ChatSendResponse> {
  const text = request.text.trim();
  if (!text) {
    throw new Error('消息内容不能为空。');
  }

  await sleep(900 + Math.floor(Math.random() * 500));

  const currentTurn = (sessionTurns.get(request.sessionId) ?? 0) + 1;
  sessionTurns.set(request.sessionId, currentTurn);

  const assistantMessage: ChatMessage = {
    id: `assistant-${Date.now()}`,
    role: 'assistant',
    content: pickReply(text, currentTurn),
    createdAt: new Date().toISOString(),
    status: 'sent',
  };

  if (!shouldGenerateImage(currentTurn, text)) {
    return { assistantMessage };
  }

  const taskId = createTask(currentTurn);

  return {
    assistantMessage,
    imageTask: {
      taskId,
      status: 'queued',
      promptHint: mockPaintings[currentTurn % mockPaintings.length].promptHint,
    },
  };
}

export async function mockGetImageTask(taskId: string): Promise<ImageTaskResponse> {
  await sleep(700);

  const task = imageTasks.get(taskId);
  if (!task) {
    return {
      taskId,
      status: 'failed',
      errorMessage: '找不到当前国画任务，请稍后重新触发。',
    };
  }

  if (task.pollsLeft > 0) {
    task.pollsLeft -= 1;
    imageTasks.set(taskId, task);
    return {
      taskId,
      status: 'processing',
    };
  }

  if (task.willFail) {
    imageTasks.delete(taskId);
    return {
      taskId,
      status: 'failed',
      errorMessage: '这次国画生成没有顺利完成，但聊天仍可继续。',
    };
  }

  const image = mockPaintings[task.imageIndex];
  imageTasks.delete(taskId);

  return {
    taskId,
    status: 'success',
    image,
  };
}
