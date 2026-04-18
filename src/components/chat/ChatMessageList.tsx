// import type { ChatMessage } from '@/types/chat';
// import { useAutoScroll } from '@/hooks/useAutoScroll';
// import { MessageBubble } from './MessageBubble';

// interface ChatMessageListProps {
//   messages: ChatMessage[];
// }

// export function ChatMessageList({ messages }: ChatMessageListProps) {
//   return (
//     <div className="h-full min-h-0 overflow-y-auto px-6 py-6 md:px-8">
//       <div className="mx-auto flex max-w-3xl flex-col gap-4">
//         {messages.map((message) => (
//           <MessageBubble key={message.id} message={message} />
//         ))}
//       </div>
//     </div>
//   );
// }
import { useEffect, useRef } from 'react';
import type { ChatMessage } from '@/types/chat';
import { MessageBubble } from '@/components/chat/MessageBubble';

interface ChatMessageListProps {
  messages: ChatMessage[];
}

export function ChatMessageList({ messages }: ChatMessageListProps) {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: 'auto',
      block: 'end',
    });
  }, [messages.length, messages[messages.length - 1]?.content]);

  return (
    <div className="h-full min-h-0 overflow-y-auto px-6 py-6 md:px-8">
      <div className="mx-auto flex max-w-3xl flex-col gap-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}