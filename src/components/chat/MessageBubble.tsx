import { LoaderCircle } from 'lucide-react';
import type { ChatMessage } from '@/types/chat';
import { cn } from '@/utils/cn';
import { formatClock } from '@/utils/time';

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';
  const isLoading = message.status === 'loading';
  const isError = message.status === 'error';

  return (
    <div className={cn('flex w-full', isUser ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'max-w-[85%] rounded-[28px] px-5 py-4 text-sm leading-7 shadow-sm md:max-w-[75%]',
          isUser
            ? 'rounded-br-lg bg-ink text-white shadow-soft'
            : 'rounded-bl-lg bg-white/90 text-ink ring-1 ring-white/80',
          isError ? 'ring-1 ring-rose-200' : '',
        )}
      >
        <div className="flex items-start gap-2">
          {isLoading ? <LoaderCircle className="mt-1 h-4 w-4 animate-spin text-slate-400" /> : null}
          <div>
            <div>{message.content}</div>
            <div className={cn('mt-2 text-[11px]', isUser ? 'text-white/70' : 'text-slate-400')}>
              {isLoading ? '生成中…' : formatClock(message.createdAt)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
