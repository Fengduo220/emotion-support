import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Expand, Image as ImageIcon, Sparkles } from 'lucide-react';
import type { InkPanelState } from '@/types/chat';
import { cn } from '@/utils/cn';

interface ImagePanelProps {
  panel: InkPanelState;
  onPreview: () => void;
}

export function ImagePanel({ panel, onPreview }: ImagePanelProps) {
  const hasImage = Boolean(panel.activeImage);
  const isGenerating = panel.stage === 'generating';
  const isSuccess = panel.stage === 'success';
  return (
    <section className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-[36px] bg-paper-wash p-6 shadow-panel ring-1 ring-white/70 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-sm tracking-[0.2em] text-slate-500">当前国画结果</div>
          <h2 className="mt-2 text-2xl font-semibold text-ink">左侧视觉展示区</h2>
        </div>
        {panel.activeImage ? (
          <button
            type="button"
            onClick={onPreview}
            className="flex items-center gap-2 rounded-full bg-white/75 px-4 py-2 text-sm text-ink ring-1 ring-white/80 transition hover:bg-white"
          >
            <Expand className="h-4 w-4" />
            放大预览
          </button>
        ) : null}
      </div>

      <div className="relative mt-6 min-h-0 flex-1 overflow-y-auto rounded-[28px] border border-[#e6e0d7] bg-[#fbf8f3] px-6 py-8">
        {isGenerating && hasImage ? (
          <img
            src={panel.activeImage?.imageUrl}
            alt={panel.activeImage?.title}
            className="absolute inset-0 h-full w-full scale-105 object-cover opacity-20 blur-md"
          />
      ) : null}

        <AnimatePresence mode="wait">
          {panel.stage === 'idle' ? (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="relative z-10 flex max-w-[760px] flex-col items-center text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-soft">
                <ImageIcon className="h-7 w-7 text-slate-500" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-ink">此刻还没有新的国画</h3>
              <p className="mt-4 text-sm leading-7 text-slate-500">
                当后端判断当前对话适合生成视觉陪伴内容时，这里会显示一幅与情绪相关的国画。
              </p>
              <div className="mt-8 h-72 w-full rounded-[28px] border border-dashed border-[#d5d0c8] bg-white/55 p-6">
                <div className="h-full w-full rounded-[22px] border border-[#ebe5dc] bg-gradient-to-br from-white to-[#f1ede7]" />
              </div>
            </motion.div>
          ) : null}
          {isGenerating && !hasImage ? (
            <motion.div
              key="generating-empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="relative z-10 flex max-w-lg flex-col items-center text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-soft">
                <Sparkles className="h-7 w-7 animate-pulse text-slate-500" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-ink">正在生成与你当前情绪相关的国画…</h3>
              <p className="mt-4 text-sm leading-7 text-slate-500">
                画面生成中，稍后会安静地更新到这里。
              </p>
              {panel.promptHint ? (
                <div className="mt-4 rounded-[20px] bg-white/80 px-4 py-3 text-xs leading-6 text-slate-500 ring-1 ring-white/80">
                  {panel.promptHint}
                </div>
              ) : null}
              <div className="mt-8 grid w-full gap-4">
                <div className="h-64 animate-pulse rounded-[28px] bg-white/70 ring-1 ring-white/80" />
                <div className="mx-auto h-3 w-36 animate-pulse rounded-full bg-white/80" />
              </div>
            </motion.div>
          ) : null}

          {hasImage ? (
            <motion.div
              key={panel.activeImage?.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.35 }}
              className="relative z-10 mx-auto flex w-full max-w-[860px] flex-col"
            >
              {isGenerating ? (
                <div className="sticky top-0 z-20 mb-4 rounded-[20px] bg-white/88 px-4 py-3 backdrop-blur-sm ring-1 ring-white/80 shadow-soft">
                  <div className="flex items-center gap-2 text-sm font-medium text-ink">
                    <Sparkles className="h-4 w-4 animate-pulse text-slate-500" />
                    正在生成新的国画，当前画面会暂时保留
                  </div>
                  <div className="mt-1 text-xs leading-6 text-slate-500">
                    向下滚动可查看本次生成提示词。
                  </div>
                </div>
              ) : null}

              <img
                src={panel.activeImage?.imageUrl}
                alt={panel.activeImage?.title}
                className="h-full max-h-[620px] w-full rounded-[28px] object-cover shadow-soft"
              />

              <div className="mt-5 rounded-[24px] bg-white/80 p-5 backdrop-blur-sm ring-1 ring-white/80">
                <div className="text-xl font-semibold text-ink">{panel.activeImage?.title}</div>
                <p className="mt-3 text-sm leading-7 text-slate-600">{panel.activeImage?.description}</p>
              </div>

              {isGenerating || panel.promptHint ? (
                <div className="mt-5 rounded-[24px] bg-white/72 p-5 ring-1 ring-white/80">
                  <div className="text-sm font-medium text-ink">本次国画生成提示词</div>
                  <p className="mt-3 text-sm leading-7 text-slate-500 break-words">
                    {panel.promptHint || '正在等待提示词返回…'}
                  </p>
                </div>
              ) : null}
            </motion.div>
          ) : null}

          {panel.stage === 'error' ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="relative z-10 flex max-w-md flex-col items-center text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-soft">
                <AlertCircle className="h-7 w-7 text-amber-500" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-ink">这次国画没有顺利抵达</h3>
              <p className="mt-4 text-sm leading-7 text-slate-500">
                {panel.errorMessage ?? '你可以继续对话，下一次触发时这里会重新尝试更新。'}
              </p>
              <div className="mt-8 rounded-[28px] border border-dashed border-[#d5d0c8] bg-white/60 px-8 py-10 text-sm text-slate-500">
                聊天不会受到影响，左侧区域会在下次触发时继续使用。
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div
        className={cn(
          'mt-5 rounded-[24px] px-4 py-4 text-sm leading-7 text-slate-500 ring-1',
          panel.stage === 'success' ? 'bg-white/75 ring-white/80' : 'bg-white/55 ring-white/70',
        )}
      >
        下滑查看本次国画生成提示词
      </div>
    </section>
  );
}
