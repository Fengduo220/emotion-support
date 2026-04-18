import { useMemo, useState } from 'react';
import { ChatHeader } from '@/components/chat/ChatHeader';
import { ChatMessageList } from '@/components/chat/ChatMessageList';
import { Composer } from '@/components/chat/Composer';
import { ImagePanel } from '@/components/chat/ImagePanel';
import { ImagePreviewModal } from '@/components/chat/ImagePreviewModal';
import { useChatStore } from '@/stores/chatStore';

export function ChatPage() {
  const messages = useChatStore((state) => state.messages);
  const panel = useChatStore((state) => state.panel);
  const isSending = useChatStore((state) => state.isSending);
  const composerValue = useChatStore((state) => state.composerValue);
  const sendMessage = useChatStore((state) => state.sendMessage);
  const setComposerValue = useChatStore((state) => state.setComposerValue);
  const sendError = useChatStore((state) => state.sendError);
  const [previewOpen, setPreviewOpen] = useState(false);

  const activePreviewImage = useMemo(() => panel.activeImage, [panel.activeImage]);

//   return (
//     <main className="min-h-screen bg-shell p-4 md:p-6">
//       <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-[1860px] gap-4 xl:grid-cols-[minmax(620px,48%)_minmax(680px,52%)]">
//         <div className="min-h-[420px] xl:flex xl:items-center">
//           <ImagePanel panel={panel} onPreview={() => setPreviewOpen(true)} />
//         </div>

//         <section className="flex min-h-[720px] flex-col overflow-hidden rounded-[36px] bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(248,245,239,0.88))] shadow-panel ring-1 ring-white/70">
//           <ChatHeader />
//           {sendError ? (
//             <div className="mx-6 mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-700 ring-1 ring-amber-100 md:mx-8">
//               {sendError}
//             </div>
//           ) : null}
//           <ChatMessageList messages={messages} />
//           <Composer
//             value={composerValue}
//             isSending={isSending}
//             onChange={setComposerValue}
//             onSend={(value) => void sendMessage(value)}
//           />
//         </section>
//       </div>

//       <ImagePreviewModal
//         image={activePreviewImage}
//         open={previewOpen && Boolean(activePreviewImage)}
//         onClose={() => setPreviewOpen(false)}
//       />
//     </main>
//   );
// }
  return (
    <main className="h-screen overflow-hidden bg-shell p-4 md:p-6">
      <div className="mx-auto grid h-[calc(100vh-2rem)] max-w-[1860px] gap-4 xl:grid-cols-[minmax(620px,48%)_minmax(680px,52%)] md:h-[calc(100vh-3rem)]">
        <div className="h-full min-h-0">
          <ImagePanel panel={panel} onPreview={() => setPreviewOpen(true)} />
        </div>

        <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-[36px] bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(248,245,239,0.88))] shadow-panel ring-1 ring-white/70">
          <ChatHeader />
          {sendError ? (
            <div className="mx-6 mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-700 ring-1 ring-amber-100 md:mx-8">
              {sendError}
            </div>
          ) : null}

          <div className="min-h-0 flex-1 overflow-hidden">
            <ChatMessageList messages={messages} />
          </div>

          <Composer
            value={composerValue}
            isSending={isSending}
            onChange={setComposerValue}
            onSend={(value) => void sendMessage(value)}
          />
        </section>
      </div>

      <ImagePreviewModal
        image={activePreviewImage}
        open={previewOpen && Boolean(activePreviewImage)}
        onClose={() => setPreviewOpen(false)}
      />
    </main>
  );
}