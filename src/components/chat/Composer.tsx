import { SendHorizonal } from 'lucide-react';
import { useMemo } from 'react';
import { MAX_MESSAGE_LENGTH } from '@/app/constants';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

interface ComposerProps {
  value: string;
  isSending: boolean;
  onChange: (value: string) => void;
  onSend: (value: string) => void;
}

export function Composer({ value, isSending, onChange, onSend }: ComposerProps) {
  const count = value.length;
  const overLimit = count > MAX_MESSAGE_LENGTH;
  const remainingText = useMemo(() => {
    return overLimit ? `已超出 ${count - MAX_MESSAGE_LENGTH} 字` : `还可输入 ${MAX_MESSAGE_LENGTH - count} 字`;
  }, [count, overLimit]);

  return (
    <div className="border-t border-white/70 px-6 py-5 md:px-8">
      <div className="mx-auto max-w-4xl rounded-[32px] bg-shell/80 p-4 ring-1 ring-white/70 backdrop-blur">
        <Textarea
          value={value}
          maxLength={MAX_MESSAGE_LENGTH + 80}
          placeholder="把此刻想说的话放在这里。按 Enter 发送，Shift + Enter 换行。"
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault();
              if (!isSending && value.trim() && !overLimit) {
                onSend(value);
              }
            }
          }}
        />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            <span className={overLimit ? 'text-rose-500' : ''}>{remainingText}</span>
            <span className="ml-3">演示中会模拟“文本先返回，国画稍后更新”。</span>
          </div>
          <Button
            type="button"
            disabled={isSending || !value.trim() || overLimit}
            onClick={() => onSend(value)}
            className="min-w-[132px] gap-2"
          >
            <SendHorizonal className="h-4 w-4" />
            {isSending ? '发送中…' : '发送'}
          </Button>
        </div>
      </div>
    </div>
  );
}
